/**
 * The Avenue Builders & Developers — Backend API & Static Server
 * - Zero-dependency Node.js (>=22.5) server using built-in node:http, node:sqlite, node:crypto
 * - MSG91 v5 SMS OTP delivery, CSPRNG generation, HMAC-SHA256 verification, cooldown & rate limits
 * - SQLite persistence for OTP sessions, rate limits, enquiries, and admin sessions
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { URL } = require('node:url');
const { DatabaseSync } = require('node:sqlite');
const {
  sanitizeHistory,
  getAiProviderConfig,
  generateAvenueChatReply
} = require('./lib/avenue-ai');

const ROOT_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff'
};

const VALID_PROJECTS = new Set([
  'The Avenue Urbania (3 & 4 BHK)',
  'The Avenue Milestone',
  'The Avenue Classico',
  'The Avenue Aaryana',
  'Viraj Avenue',
  'The Avenue Aura',
  'The Avenue Bliss',
  'The Avenue Flora',
  'The Avenue Commercial',
  'Completed NA Plots (Pathardi / Indira Nagar)',
  'General Property Enquiry'
]);

const VALID_PROPERTY_TYPES = new Set(['Residential', 'Commercial']);
const VALID_ENQUIRY_STATUSES = new Set(['New', 'Contacted', 'Site Visit Scheduled', 'Closed']);

function loadDotEnv(envFilePath) {
  const loaded = {};
  if (!fs.existsSync(envFilePath)) return loaded;
  const content = fs.readFileSync(envFilePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let val = line.slice(eqIndex + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    loaded[key] = val;
  }
  return loaded;
}

function normalizeIndianMobile(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return `91${digits}`;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits;
  }
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    return `91${digits.slice(1)}`;
  }
  return null;
}

function maskMobile(normalizedMobile) {
  if (!normalizedMobile || normalizedMobile.length < 12) return '******';
  return `+91 ${normalizedMobile.slice(2, 4)}••••${normalizedMobile.slice(-4)}`;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

function sha256Hex(value) {
  return crypto.createHash('sha256').update(String(value)).digest('hex');
}

function timingSafeMatchHex(aHex, bHex) {
  if (typeof aHex !== 'string' || typeof bHex !== 'string') return false;
  if (aHex.length !== bHex.length || aHex.length === 0) return false;
  return crypto.timingSafeEqual(Buffer.from(aHex, 'hex'), Buffer.from(bHex, 'hex'));
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const cookies = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try {
      cookies[k] = decodeURIComponent(v);
    } catch {
      cookies[k] = v;
    }
  }
  return cookies;
}

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(Object.assign(new Error('Request payload too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) return resolve({});
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        resolve(parsed && typeof parsed === 'object' ? parsed : {});
      } catch {
        reject(Object.assign(new Error('Invalid JSON payload'), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    ...extraHeaders
  });
  res.end(body);
}

function escapeCsvCell(val) {
  const str = String(val ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function initDatabase(dbPath) {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS otp_sessions (
      id TEXT PRIMARY KEY,
      mobile TEXT NOT NULL,
      otp_hash TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      resend_available_at INTEGER NOT NULL,
      resend_count INTEGER NOT NULL DEFAULT 0,
      failed_attempts INTEGER NOT NULL DEFAULT 0,
      verified_at INTEGER,
      verification_token_hash TEXT,
      consumed_at INTEGER,
      ip_address TEXT,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_otp_sessions_mobile ON otp_sessions(mobile);

    CREATE TABLE IF NOT EXISTS otp_rate_limits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      limit_key TEXT NOT NULL,
      requested_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_otp_rate_key_time ON otp_rate_limits(limit_key, requested_at);

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_id TEXT UNIQUE NOT NULL,
      full_name TEXT NOT NULL,
      mobile TEXT NOT NULL,
      email TEXT NOT NULL,
      interested_project TEXT NOT NULL,
      property_type TEXT NOT NULL,
      message TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT 'homepage',
      otp_session_id TEXT NOT NULL,
      verified_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries(created_at DESC);

    CREATE TABLE IF NOT EXISTS admin_sessions (
      token_hash TEXT PRIMARY KEY,
      expires_at INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
  return db;
}

function createAppServer(options = {}) {
  const fileEnv = loadDotEnv(path.join(ROOT_DIR, '.env'));
  const env = { ...fileEnv, ...process.env, ...(options.env || {}) };

  const dbPath = options.dbPath || path.join(ROOT_DIR, 'data', 'avenue.sqlite');
  const db = initDatabase(dbPath);

  const otpHmacSecret = env.OTP_HMAC_SECRET && env.OTP_HMAC_SECRET.length >= 16
    ? env.OTP_HMAC_SECRET
    : crypto.randomBytes(32).toString('hex');

  const otpExpiryMinutes = Math.min(15, Math.max(1, parseInt(env.MSG91_OTP_EXPIRY_MINUTES || '5', 10) || 5));
  const otpCooldownSeconds = Math.min(120, Math.max(10, parseInt(env.OTP_COOLDOWN_SECONDS || '30', 10) || 30));
  const otpExpiryMs = otpExpiryMinutes * 60 * 1000;
  const otpCooldownMs = otpCooldownSeconds * 1000;
  const maxFailedAttempts = 5;
  const maxResendsPerSession = 3;
  const maxSendsPerMobilePerHour = 5;
  const maxSendsPerIpPerHour = 20;

  const msg91ApiUrl = env.MSG91_API_URL || 'https://control.msg91.com/api/v5/otp';

  function hashOtp(sessionId, otp) {
    return crypto
      .createHmac('sha256', otpHmacSecret)
      .update(`${sessionId}:${otp}`)
      .digest('hex');
  }

  function isMsg91Configured() {
    const key = (env.MSG91_AUTH_KEY || '').trim();
    const tpl = (env.MSG91_TEMPLATE_ID || '').trim();
    return Boolean(
      key &&
      tpl &&
      !key.includes('your_msg91_auth_key_here') &&
      !tpl.includes('your_msg91_otp_template_id_here')
    );
  }

  async function dispatchMsg91Sms(normalizedMobile, otp) {
    const endpoint = new URL(msg91ApiUrl);
    endpoint.searchParams.set('template_id', env.MSG91_TEMPLATE_ID.trim());
    endpoint.searchParams.set('mobile', normalizedMobile);
    endpoint.searchParams.set('otp', otp);
    endpoint.searchParams.set('otp_expiry', String(otpExpiryMinutes));
    endpoint.searchParams.set('otp_length', '6');

    const response = await fetch(endpoint.toString(), {
      method: 'POST',
      headers: {
        authkey: env.MSG91_AUTH_KEY.trim(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({})
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || (data.type && String(data.type).toLowerCase() !== 'success')) {
      const reason = data.message || `MSG91 HTTP ${response.status}`;
      throw Object.assign(new Error(`SMS delivery failed: ${reason}`), { statusCode: 502 });
    }
    return data;
  }

  function checkAndRecordChatRateLimit(ipAddress, now) {
    const windowMs = 10 * 60 * 1000;
    const windowStart = now - windowMs;
    const key = `chat:${ipAddress}`;
    const rows = db
      .prepare('SELECT requested_at FROM otp_rate_limits WHERE limit_key = ? AND requested_at >= ? ORDER BY requested_at ASC')
      .all(key, windowStart);

    if (rows.length >= 20) {
      const retryAfterSeconds = Math.max(1, Math.ceil((rows[0].requested_at + windowMs - now) / 1000));
      return { allowed: false, retryAfterSeconds };
    }

    db.prepare('INSERT INTO otp_rate_limits (limit_key, requested_at) VALUES (?, ?)').run(key, now);
    return { allowed: true, retryAfterSeconds: 0 };
  }

  function checkAndRecordRateLimit(normalizedMobile, ipAddress, now) {
    const oneHourAgo = now - 60 * 60 * 1000;
    db.prepare('DELETE FROM otp_rate_limits WHERE requested_at < ?').run(oneHourAgo);

    const mobileCount = db
      .prepare('SELECT COUNT(*) AS cnt FROM otp_rate_limits WHERE limit_key = ? AND requested_at >= ?')
      .get(`mobile:${normalizedMobile}`, oneHourAgo).cnt;

    if (mobileCount >= maxSendsPerMobilePerHour) {
      return { allowed: false, message: 'Too many OTP requests for this mobile number. Please try again later.' };
    }

    const ipCount = db
      .prepare('SELECT COUNT(*) AS cnt FROM otp_rate_limits WHERE limit_key = ? AND requested_at >= ?')
      .get(`ip:${ipAddress}`, oneHourAgo).cnt;

    if (ipCount >= maxSendsPerIpPerHour) {
      return { allowed: false, message: 'Too many OTP requests from this network. Please try again later.' };
    }

    const insertRate = db.prepare('INSERT INTO otp_rate_limits (limit_key, requested_at) VALUES (?, ?)');
    insertRate.run(`mobile:${normalizedMobile}`, now);
    insertRate.run(`ip:${ipAddress}`, now);
    return { allowed: true };
  }

  function authenticateAdmin(req) {
    const cookies = parseCookies(req);
    const rawToken = cookies.tabd_admin_session || (req.headers['x-admin-token'] || '');
    if (!rawToken || typeof rawToken !== 'string') return false;
    const tokenHash = sha256Hex(rawToken);
    const now = Date.now();
    db.prepare('DELETE FROM admin_sessions WHERE expires_at < ?').run(now);
    const row = db
      .prepare('SELECT token_hash, expires_at FROM admin_sessions WHERE token_hash = ?')
      .get(tokenHash);
    return Boolean(row && row.expires_at >= now);
  }

  function serveStaticFile(reqPath, res) {
    let cleanPath = reqPath === '/' ? '/index.html' : reqPath;
    if (cleanPath === '/admin' || cleanPath === '/admin/') {
      cleanPath = '/admin.html';
    }
    try {
      cleanPath = decodeURIComponent(cleanPath);
    } catch {
      res.writeHead(400);
      res.end('Bad Request');
      return;
    }

    // Block sensitive backend files, dotfiles, database directory, tests, and backup directory
    const lower = cleanPath.toLowerCase();
    const firstSegment = lower.split('/').filter(Boolean)[0] || '';
    if (
      firstSegment.startsWith('.') ||
      firstSegment === 'data' ||
      firstSegment === 'tests' ||
      firstSegment === 'node_modules' ||
      firstSegment === '_original_local_backup' ||
      firstSegment === 'api' ||
      firstSegment === 'lib' ||
      firstSegment === 'scripts' ||
      firstSegment === 'src' ||
      firstSegment === 'legacy' ||
      lower === '/server.js' ||
      lower === '/package.json' ||
      lower === '/package-lock.json' ||
      lower === '/vite.config.js' ||
      lower === '/vercel.json'
    ) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    const resolved = path.resolve(ROOT_DIR, `.${cleanPath}`);
    if (!resolved.startsWith(ROOT_DIR)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    const sendResolvedFile = (filePath) => {
      const ext = path.extname(filePath).toLowerCase();
      const mimeType = MIME_TYPES[ext] || 'application/octet-stream';
      res.writeHead(200, {
        'Content-Type': mimeType,
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'SAMEORIGIN'
      });
      fs.createReadStream(filePath).pipe(res);
    };

    fs.stat(resolved, (err, stats) => {
      if (!err && stats.isFile()) {
        return sendResolvedFile(resolved);
      }

      if (firstSegment === 'assets' || firstSegment === 'images' || firstSegment === 'references' || lower === '/favicon.ico') {
        const publicRoot = path.join(ROOT_DIR, 'public');
        const publicResolved = path.resolve(publicRoot, `.${cleanPath}`);
        if (publicResolved.startsWith(publicRoot)) {
          return fs.stat(publicResolved, (pubErr, pubStats) => {
            if (!pubErr && pubStats.isFile()) {
              return sendResolvedFile(publicResolved);
            }
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Not Found');
          });
        }
      }

      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
    });
  }

  const server = http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url, 'http://localhost');
    const pathname = reqUrl.pathname;
    const method = (req.method || 'GET').toUpperCase();

    try {
      // 1. Health Check
      if (pathname === '/api/health' && method === 'GET') {
        return sendJson(res, 200, {
          ok: true,
          provider: 'MSG91',
          smsConfigured: isMsg91Configured(),
          aiConfigured: Boolean(getAiProviderConfig(env)),
          adminConfigured: Boolean((env.ADMIN_PASSWORD || '').trim() && !env.ADMIN_PASSWORD.includes('replace_with'))
        });
      }

      // 1b. Avenue AI Assistant Chat Endpoint (Secure server-side AI proxy with rate limiting)
      if (pathname === '/api/chat' && method === 'POST') {
        const ip = getClientIp(req);
        const now = Date.now();
        const chatRate = checkAndRecordChatRateLimit(ip, now);
        if (!chatRate.allowed) {
          return sendJson(res, 429, {
            ok: false,
            error: `Too many chat requests. Please wait ${chatRate.retryAfterSeconds}s and try again.`,
            retryAfterSeconds: chatRate.retryAfterSeconds
          }, { 'Retry-After': String(chatRate.retryAfterSeconds) });
        }

        const body = await readJsonBody(req, 32 * 1024);
        const message = String(body.message || '').trim();
        if (!message || message.length > 800) {
          return sendJson(res, 400, {
            ok: false,
            error: 'Please enter a message between 1 and 800 characters.'
          });
        }

        const history = sanitizeHistory(body.history);
        const aiResult = await generateAvenueChatReply({ message, history, env });
        return sendJson(res, 200, {
          ok: true,
          reply: aiResult.reply,
          suggestedProject: aiResult.suggestedProject,
          showEnquireCta: aiResult.showEnquireCta,
          links: aiResult.links,
          followUps: aiResult.followUps
        });
      }

      // 2. Send / Resend OTP
      if (pathname === '/api/otp/send' && method === 'POST') {
        if (!isMsg91Configured()) {
          return sendJson(res, 503, {
            ok: false,
            error: 'SMS OTP service is not configured yet. Please add MSG91_AUTH_KEY and MSG91_TEMPLATE_ID in .env.'
          });
        }

        const body = await readJsonBody(req);
        const normalizedMobile = normalizeIndianMobile(body.mobile);
        if (!normalizedMobile) {
          return sendJson(res, 400, {
            ok: false,
            error: 'Please enter a valid 10-digit Indian mobile number.'
          });
        }

        const now = Date.now();
        const ip = getClientIp(req);
        const existingSessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : '';

        if (existingSessionId) {
          const prev = db.prepare('SELECT * FROM otp_sessions WHERE id = ? AND mobile = ?').get(existingSessionId, normalizedMobile);
          if (prev) {
            if (now < prev.resend_available_at) {
              const retryAfterSeconds = Math.ceil((prev.resend_available_at - now) / 1000);
              return sendJson(res, 429, {
                ok: false,
                error: `Please wait ${retryAfterSeconds}s before requesting another OTP.`,
                retryAfterSeconds
              });
            }
            if (prev.resend_count >= maxResendsPerSession) {
              return sendJson(res, 429, {
                ok: false,
                error: 'Maximum resend attempts reached for this request. Please try again later.'
              });
            }
          }
        } else {
          // Enforce cooldown across fresh triggers for the same mobile too
          const latestForMobile = db
            .prepare('SELECT resend_available_at FROM otp_sessions WHERE mobile = ? ORDER BY rowid DESC LIMIT 1')
            .get(normalizedMobile);
          if (latestForMobile && now < latestForMobile.resend_available_at) {
            const retryAfterSeconds = Math.ceil((latestForMobile.resend_available_at - now) / 1000);
            return sendJson(res, 429, {
              ok: false,
              error: `An OTP was recently sent. Please wait ${retryAfterSeconds}s before retrying.`,
              retryAfterSeconds
            });
          }
        }

        const rateCheck = checkAndRecordRateLimit(normalizedMobile, ip, now);
        if (!rateCheck.allowed) {
          return sendJson(res, 429, { ok: false, error: rateCheck.message });
        }

        const sessionId = existingSessionId && db.prepare('SELECT 1 FROM otp_sessions WHERE id = ? AND mobile = ?').get(existingSessionId, normalizedMobile)
          ? existingSessionId
          : crypto.randomUUID();
        const otp = String(crypto.randomInt(100000, 1000000));
        const otpHash = hashOtp(sessionId, otp);
        const expiresAt = now + otpExpiryMs;
        const resendAvailableAt = now + otpCooldownMs;

        try {
          await dispatchMsg91Sms(normalizedMobile, otp);
        } catch (smsErr) {
          return sendJson(res, smsErr.statusCode || 502, {
            ok: false,
            error: smsErr.message || 'Unable to send OTP via SMS right now.'
          });
        }

        const isResend = Boolean(
          existingSessionId &&
          db.prepare('SELECT id FROM otp_sessions WHERE id = ? AND mobile = ?').get(sessionId, normalizedMobile)
        );

        if (isResend) {
          db.prepare(`
            UPDATE otp_sessions
            SET otp_hash = ?, expires_at = ?, resend_available_at = ?,
                resend_count = resend_count + 1, failed_attempts = 0,
                verified_at = NULL, verification_token_hash = NULL, consumed_at = NULL
            WHERE id = ?
          `).run(otpHash, expiresAt, resendAvailableAt, sessionId);
        } else {
          db.prepare(`
            INSERT INTO otp_sessions (
              id, mobile, otp_hash, expires_at, resend_available_at,
              resend_count, failed_attempts, ip_address, created_at
            ) VALUES (?, ?, ?, ?, ?, 0, 0, ?, ?)
          `).run(sessionId, normalizedMobile, otpHash, expiresAt, resendAvailableAt, ip, new Date(now).toISOString());
        }

        return sendJson(res, 200, {
          ok: true,
          sessionId,
          maskedMobile: maskMobile(normalizedMobile),
          expiresInSeconds: otpExpiryMinutes * 60,
          cooldownSeconds: otpCooldownSeconds
        });
      }

      // 3. Verify OTP
      if (pathname === '/api/otp/verify' && method === 'POST') {
        const body = await readJsonBody(req);
        const sessionId = String(body.sessionId || '').trim();
        const normalizedMobile = normalizeIndianMobile(body.mobile);
        const otp = String(body.otp || '').trim();

        if (!sessionId || !normalizedMobile || !/^\d{6}$/.test(otp)) {
          return sendJson(res, 400, {
            ok: false,
            error: 'Please enter the valid 6-digit OTP sent to your mobile.'
          });
        }

        const session = db.prepare('SELECT * FROM otp_sessions WHERE id = ?').get(sessionId);
        if (!session || session.mobile !== normalizedMobile) {
          return sendJson(res, 404, {
            ok: false,
            error: 'OTP session not found or mobile number changed. Please request a new OTP.'
          });
        }

        if (session.consumed_at) {
          return sendJson(res, 409, {
            ok: false,
            error: 'This OTP session has already been used. Please request a new OTP.'
          });
        }

        if (session.failed_attempts >= maxFailedAttempts) {
          return sendJson(res, 429, {
            ok: false,
            error: 'Too many failed verification attempts. Please request a new OTP.'
          });
        }

        const now = Date.now();
        if (now > session.expires_at) {
          return sendJson(res, 410, {
            ok: false,
            error: 'OTP has expired. Please request a fresh OTP.'
          });
        }

        const candidateHash = hashOtp(sessionId, otp);
        if (!timingSafeMatchHex(candidateHash, session.otp_hash)) {
          const nextAttempts = session.failed_attempts + 1;
          db.prepare('UPDATE otp_sessions SET failed_attempts = ? WHERE id = ?').run(nextAttempts, sessionId);
          const remaining = Math.max(0, maxFailedAttempts - nextAttempts);
          return sendJson(res, 400, {
            ok: false,
            error: remaining > 0
              ? `Incorrect OTP. ${remaining} ${remaining === 1 ? 'attempt' : 'attempts'} remaining.`
              : 'Incorrect OTP. Maximum attempts reached; please request a new OTP.',
            attemptsRemaining: remaining
          });
        }

        const verificationToken = crypto.randomBytes(24).toString('hex');
        const tokenHash = sha256Hex(verificationToken);

        db.prepare(`
          UPDATE otp_sessions
          SET verified_at = ?, verification_token_hash = ?
          WHERE id = ?
        `).run(now, tokenHash, sessionId);

        return sendJson(res, 200, {
          ok: true,
          verificationToken,
          verifiedMobile: maskMobile(normalizedMobile)
        });
      }

      // 4. Submit Verified Enquiry
      if (pathname === '/api/enquiries' && method === 'POST') {
        const body = await readJsonBody(req);
        const fullName = String(body.fullName || '').trim();
        const normalizedMobile = normalizeIndianMobile(body.mobile);
        const email = String(body.email || '').trim();
        const interestedProject = String(body.interestedProject || '').trim();
        const propertyType = String(body.propertyType || '').trim();
        const message = String(body.message || '').trim().slice(0, 1500);
        const source = body.source === 'navbar-modal'
          ? 'navbar-modal'
          : body.source === 'chatbot'
            ? 'chatbot'
            : 'homepage';
        const sessionId = String(body.sessionId || '').trim();
        const verificationToken = String(body.verificationToken || '').trim();

        if (fullName.length < 2 || fullName.length > 120) {
          return sendJson(res, 400, { ok: false, error: 'Please enter your full name.' });
        }
        if (!normalizedMobile) {
          return sendJson(res, 400, { ok: false, error: 'Please enter a valid 10-digit Indian mobile number.' });
        }
        if (!isValidEmail(email)) {
          return sendJson(res, 400, { ok: false, error: 'Please enter a valid email address.' });
        }
        if (!VALID_PROJECTS.has(interestedProject)) {
          return sendJson(res, 400, { ok: false, error: 'Please select a valid project or interest option.' });
        }
        if (!VALID_PROPERTY_TYPES.has(propertyType)) {
          return sendJson(res, 400, { ok: false, error: 'Please choose Residential or Commercial property type.' });
        }
        if (!sessionId || !verificationToken) {
          return sendJson(res, 403, { ok: false, error: 'Please complete mobile OTP verification before submitting.' });
        }

        const session = db.prepare('SELECT * FROM otp_sessions WHERE id = ?').get(sessionId);
        const now = Date.now();
        if (
          !session ||
          session.mobile !== normalizedMobile ||
          !session.verified_at ||
          !session.verification_token_hash ||
          session.consumed_at ||
          now - session.verified_at > 30 * 60 * 1000 ||
          !timingSafeMatchHex(sha256Hex(verificationToken), session.verification_token_hash)
        ) {
          return sendJson(res, 403, {
            ok: false,
            error: 'Mobile verification is invalid or expired. Please verify your mobile number again.'
          });
        }

        const createdIso = new Date(now).toISOString();
        const verifiedIso = new Date(session.verified_at).toISOString();
        const datePart = createdIso.slice(0, 10).replace(/-/g, '');
        const randomCode = crypto.randomBytes(2).toString('hex').toUpperCase();
        const referenceId = `TABD-${datePart}-${randomCode}`;

        db.exec('BEGIN IMMEDIATE');
        try {
          const updateRes = db.prepare(`
            UPDATE otp_sessions SET consumed_at = ? WHERE id = ? AND consumed_at IS NULL
          `).run(now, sessionId);

          if (updateRes.changes !== 1) {
            db.exec('ROLLBACK');
            return sendJson(res, 409, {
              ok: false,
              error: 'This verification has already been used. Please verify again.'
            });
          }

          db.prepare(`
            INSERT INTO enquiries (
              reference_id, full_name, mobile, email, interested_project,
              property_type, message, source, otp_session_id, verified_at, status, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?)
          `).run(
            referenceId,
            fullName,
            normalizedMobile,
            email,
            interestedProject,
            propertyType,
            message,
            source,
            sessionId,
            verifiedIso,
            createdIso
          );
          db.exec('COMMIT');
        } catch (txErr) {
          db.exec('ROLLBACK');
          throw txErr;
        }

        return sendJson(res, 201, {
          ok: true,
          referenceId,
          submittedAt: createdIso
        });
      }

      // 5. Company Admin Authentication
      if (pathname === '/api/admin/login' && method === 'POST') {
        const expectedPass = (env.ADMIN_PASSWORD || '').trim();
        if (!expectedPass || expectedPass.includes('replace_with')) {
          return sendJson(res, 503, {
            ok: false,
            error: 'Admin password is not configured. Set ADMIN_PASSWORD in your .env file.'
          });
        }

        const body = await readJsonBody(req);
        const submittedPass = String(body.password || '');
        const match = timingSafeMatchHex(sha256Hex(submittedPass), sha256Hex(expectedPass));
        if (!match) {
          return sendJson(res, 401, { ok: false, error: 'Invalid admin password.' });
        }

        const rawToken = crypto.randomBytes(32).toString('hex');
        const tokenHash = sha256Hex(rawToken);
        const ttlMs = 12 * 60 * 60 * 1000;
        const expiresAt = Date.now() + ttlMs;
        db.prepare('INSERT INTO admin_sessions (token_hash, expires_at, created_at) VALUES (?, ?, ?)')
          .run(tokenHash, expiresAt, new Date().toISOString());

        const cookieFlags = `tabd_admin_session=${encodeURIComponent(rawToken)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${ttlMs / 1000}`;
        return sendJson(res, 200, { ok: true }, { 'Set-Cookie': cookieFlags });
      }

      if (pathname === '/api/admin/logout' && method === 'POST') {
        const cookies = parseCookies(req);
        if (cookies.tabd_admin_session) {
          db.prepare('DELETE FROM admin_sessions WHERE token_hash = ?').run(sha256Hex(cookies.tabd_admin_session));
        }
        return sendJson(res, 200, { ok: true }, {
          'Set-Cookie': 'tabd_admin_session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0'
        });
      }

      if (pathname === '/api/admin/session' && method === 'GET') {
        return sendJson(res, 200, { authenticated: authenticateAdmin(req) });
      }

      // 6. Company Admin Enquiries Listing, Update & CSV Export
      if (pathname === '/api/admin/enquiries' && method === 'GET') {
        if (!authenticateAdmin(req)) {
          return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
        }

        const search = (reqUrl.searchParams.get('search') || '').trim().toLowerCase();
        const status = (reqUrl.searchParams.get('status') || '').trim();
        const propertyType = (reqUrl.searchParams.get('propertyType') || '').trim();

        let sql = 'SELECT * FROM enquiries WHERE 1=1';
        const params = [];

        if (status && VALID_ENQUIRY_STATUSES.has(status)) {
          sql += ' AND status = ?';
          params.push(status);
        }
        if (propertyType && VALID_PROPERTY_TYPES.has(propertyType)) {
          sql += ' AND property_type = ?';
          params.push(propertyType);
        }
        if (search) {
          sql += ' AND (LOWER(full_name) LIKE ? OR LOWER(email) LIKE ? OR mobile LIKE ? OR LOWER(interested_project) LIKE ? OR LOWER(reference_id) LIKE ?)';
          const like = `%${search}%`;
          params.push(like, like, like, like, like);
        }
        sql += ' ORDER BY created_at DESC, id DESC';

        const enquiries = db.prepare(sql).all(...params);
        const stats = db.prepare(`
          SELECT
            COUNT(*) AS total,
            SUM(CASE WHEN status = 'New' THEN 1 ELSE 0 END) AS newCount,
            SUM(CASE WHEN property_type = 'Residential' THEN 1 ELSE 0 END) AS residentialCount,
            SUM(CASE WHEN property_type = 'Commercial' THEN 1 ELSE 0 END) AS commercialCount
          FROM enquiries
        `).get();

        return sendJson(res, 200, { ok: true, enquiries, stats });
      }

      if (pathname.startsWith('/api/admin/enquiries/') && pathname !== '/api/admin/enquiries/export.csv' && method === 'PATCH') {
        if (!authenticateAdmin(req)) {
          return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
        }
        const id = parseInt(pathname.split('/').pop(), 10);
        if (!Number.isInteger(id) || id <= 0) {
          return sendJson(res, 400, { ok: false, error: 'Invalid enquiry ID.' });
        }
        const body = await readJsonBody(req);
        const updates = [];
        const params = [];

        if (body.status !== undefined) {
          if (!VALID_ENQUIRY_STATUSES.has(body.status)) {
            return sendJson(res, 400, { ok: false, error: 'Invalid status value.' });
          }
          updates.push('status = ?');
          params.push(body.status);
        }
        if (body.notes !== undefined) {
          updates.push('notes = ?');
          params.push(String(body.notes).slice(0, 1000));
        }

        if (updates.length === 0) {
          return sendJson(res, 400, { ok: false, error: 'No updates supplied.' });
        }
        params.push(id);
        const result = db.prepare(`UPDATE enquiries SET ${updates.join(', ')} WHERE id = ?`).run(...params);
        if (result.changes === 0) {
          return sendJson(res, 404, { ok: false, error: 'Enquiry not found.' });
        }
        const updated = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id);
        return sendJson(res, 200, { ok: true, enquiry: updated });
      }

      if (pathname === '/api/admin/enquiries/export.csv' && method === 'GET') {
        if (!authenticateAdmin(req)) {
          return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
        }
        const rows = db.prepare('SELECT * FROM enquiries ORDER BY created_at DESC, id DESC').all();
        const header = [
          'Reference ID',
          'Submitted At',
          'Full Name',
          'Mobile',
          'Email',
          'Interested Project',
          'Property Type',
          'Source',
          'Status',
          'Message',
          'Internal Notes'
        ];
        const lines = [header.map(escapeCsvCell).join(',')];
        for (const r of rows) {
          lines.push([
            r.reference_id,
            r.created_at,
            r.full_name,
            `+${r.mobile}`,
            r.email,
            r.interested_project,
            r.property_type,
            r.source,
            r.status,
            r.message,
            r.notes
          ].map(escapeCsvCell).join(','));
        }

        res.writeHead(200, {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="avenue-enquiries.csv"',
          'Cache-Control': 'no-store'
        });
        res.end(lines.join('\r\n'));
        return;
      }

      if (pathname.startsWith('/api/')) {
        return sendJson(res, 404, { ok: false, error: 'API endpoint not found.' });
      }

      // Static Site Serving
      if (method === 'GET' || method === 'HEAD') {
        serveStaticFile(pathname, res);
        return;
      }

      res.writeHead(405);
      res.end('Method Not Allowed');
    } catch (err) {
      const code = err.statusCode || 500;
      if (code >= 500) console.error('Server error:', err);
      return sendJson(res, code, {
        ok: false,
        code: err.code || undefined,
        error: err.message || 'Internal server error.'
      });
    }
  });

  server.on('close', () => {
    try {
      db.close();
    } catch {}
  });

  return { server, db, env };
}

if (require.main === module) {
  const { server, env } = createAppServer();
  const host = (env.HOST || '127.0.0.1').trim();
  const hasExplicitPort = Boolean((env.PORT || '').trim());
  const requestedPort = parseInt(env.PORT || '3000', 10) || 3000;
  const fallbackPorts = [4000, 5000, 8080, 0];
  let fallbackIndex = 0;

  server.on('error', (err) => {
    if ((err.code === 'EACCES' || err.code === 'EADDRINUSE') && !hasExplicitPort && fallbackIndex < fallbackPorts.length) {
      const nextPort = fallbackPorts[fallbackIndex++];
      console.warn(
        `Port ${requestedPort} unavailable on ${host} (${err.code}). ` +
        `Windows may reserve ranges like 2924-3023; trying port ${nextPort || 'auto'}...`
      );
      server.listen(nextPort, host);
      return;
    }

    if (err.code === 'EACCES') {
      console.error(
        `Cannot bind ${host}:${err.port || requestedPort} (${err.code}). ` +
        `Check Windows excluded ports with "netsh interface ipv4 show excludedportrange protocol=tcp" ` +
        `or set PORT=4000 (or 5000) in .env.`
      );
    } else {
      console.error('Failed to start server:', err);
    }
    process.exit(1);
  });

  server.listen(requestedPort, host, () => {
    const addr = server.address();
    const activePort = addr && typeof addr === 'object' ? addr.port : requestedPort;
    console.log(`The Avenue server running at http://${host}:${activePort}`);
  });
}

module.exports = { createAppServer, normalizeIndianMobile };
