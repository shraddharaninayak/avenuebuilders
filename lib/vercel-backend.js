/**
 * Shared Vercel Serverless Backend Utilities for The Avenue OTP & Enquiry API (/api/*)
 * - Stateless HMAC-SHA256 challenge & verification tokens (works cleanly across serverless lambdas)
 * - Real MSG91 v5 SMS OTP dispatch
 * - Supports Turso/LibSQL HTTP API (TURSO_DATABASE_URL + TURSO_AUTH_TOKEN) or /tmp/avenue.sqlite fallback
 */

const crypto = require('node:crypto');
const path = require('node:path');
const fs = require('node:fs');
const { URL } = require('node:url');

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

function getSecret(env = process.env) {
  const s = (env.OTP_HMAC_SECRET || '').trim();
  if (s && s.length >= 16 && !s.includes('replace_with')) return s;
  return null;
}

function isMsg91Configured(env = process.env) {
  const key = (env.MSG91_AUTH_KEY || '').trim();
  const tpl = (env.MSG91_TEMPLATE_ID || '').trim();
  return Boolean(
    key &&
    tpl &&
    !key.includes('your_msg91_auth_key_here') &&
    !tpl.includes('your_msg91_otp_template_id_here')
  );
}

function isAdminConfigured(env = process.env) {
  const pass = (env.ADMIN_PASSWORD || '').trim();
  return Boolean(pass && !pass.includes('replace_with'));
}

function normalizeIndianMobile(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) return digits;
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) return `91${digits.slice(1)}`;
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

function signPayload(payloadObj, secret) {
  const b64 = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(b64).digest('base64url');
  return `${b64}.${sig}`;
}

function verifySignedPayload(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [b64, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(b64).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(b64, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

function hashOtp(challengeId, mobile, otp, secret) {
  return crypto
    .createHmac('sha256', secret)
    .update(`${challengeId}:${mobile}:${otp}`)
    .digest('hex');
}

function parseCookies(req) {
  const header = req.headers?.cookie || '';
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

async function readJsonBody(req, maxBytes = 64 * 1024) {
  if (req.body && typeof req.body === 'object') return req.body;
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

async function dispatchMsg91Sms(normalizedMobile, otp, expiryMinutes, env = process.env) {
  const apiUrl = env.MSG91_API_URL || 'https://control.msg91.com/api/v5/otp';
  const endpoint = new URL(apiUrl);
  endpoint.searchParams.set('template_id', env.MSG91_TEMPLATE_ID.trim());
  endpoint.searchParams.set('mobile', normalizedMobile);
  endpoint.searchParams.set('otp', otp);
  endpoint.searchParams.set('otp_expiry', String(expiryMinutes));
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

function createTursoAdapter(url, authToken) {
  const httpUrl = url.replace(/^libsql:\/\//i, 'https://').replace(/\/$/, '') + '/v2/pipeline';

  async function execStatements(requests) {
    const response = await fetch(httpUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ requests })
    });
    if (!response.ok) {
      throw new Error(`Turso HTTP error ${response.status}`);
    }
    const json = await response.json();
    const results = json.results || [];
    for (const r of results) {
      if (r.type === 'error') {
        throw new Error(r.error?.message || 'Turso SQL error');
      }
    }
    return results;
  }

  function toTursoArgs(params) {
    return params.map((v) => {
      if (v === null || v === undefined) return { type: 'null', value: null };
      if (typeof v === 'number' && Number.isInteger(v)) return { type: 'integer', value: String(v) };
      if (typeof v === 'number') return { type: 'float', value: v };
      return { type: 'text', value: String(v) };
    });
  }

  function mapRows(result) {
    const cols = (result?.response?.result?.cols || []).map((c) => c.name);
    const rows = result?.response?.result?.rows || [];
    return rows.map((row) => {
      const obj = {};
      cols.forEach((col, i) => {
        const cell = row[i];
        if (!cell || cell.type === 'null') obj[col] = null;
        else if (cell.type === 'integer') obj[col] = parseInt(cell.value, 10);
        else if (cell.type === 'float') obj[col] = Number(cell.value);
        else obj[col] = cell.value;
      });
      return obj;
    });
  }

  async function ensureSchema() {
    await execStatements([
      {
        type: 'execute',
        stmt: {
          sql: `CREATE TABLE IF NOT EXISTS enquiries (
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
          )`
        }
      },
      { type: 'close' }
    ]);
  }

  return {
    type: 'turso',
    async insertEnquiry(entry) {
      await ensureSchema();
      const dup = await execStatements([
        { type: 'execute', stmt: { sql: 'SELECT id FROM enquiries WHERE otp_session_id = ? LIMIT 1', args: toTursoArgs([entry.otpSessionId]) } },
        { type: 'close' }
      ]);
      if (mapRows(dup[0]).length > 0) {
        throw Object.assign(new Error('This verification has already been used. Please verify again.'), { statusCode: 409 });
      }
      await execStatements([
        {
          type: 'execute',
          stmt: {
            sql: `INSERT INTO enquiries (
              reference_id, full_name, mobile, email, interested_project,
              property_type, message, source, otp_session_id, verified_at, status, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?)`,
            args: toTursoArgs([
              entry.referenceId,
              entry.fullName,
              entry.mobile,
              entry.email,
              entry.interestedProject,
              entry.propertyType,
              entry.message,
              entry.source,
              entry.otpSessionId,
              entry.verifiedAt,
              entry.createdAt
            ])
          }
        },
        { type: 'close' }
      ]);
    },
    async listEnquiries({ search, status, propertyType } = {}) {
      await ensureSchema();
      let sql = 'SELECT * FROM enquiries WHERE 1=1';
      const args = [];
      if (status && VALID_ENQUIRY_STATUSES.has(status)) {
        sql += ' AND status = ?';
        args.push(status);
      }
      if (propertyType && VALID_PROPERTY_TYPES.has(propertyType)) {
        sql += ' AND property_type = ?';
        args.push(propertyType);
      }
      if (search) {
        const like = `%${search.toLowerCase()}%`;
        sql += ' AND (LOWER(full_name) LIKE ? OR LOWER(email) LIKE ? OR mobile LIKE ? OR LOWER(interested_project) LIKE ? OR LOWER(reference_id) LIKE ?)';
        args.push(like, like, like, like, like);
      }
      sql += ' ORDER BY created_at DESC, id DESC';

      const results = await execStatements([
        { type: 'execute', stmt: { sql, args: toTursoArgs(args) } },
        {
          type: 'execute',
          stmt: {
            sql: `SELECT
              COUNT(*) AS total,
              SUM(CASE WHEN status = 'New' THEN 1 ELSE 0 END) AS newCount,
              SUM(CASE WHEN property_type = 'Residential' THEN 1 ELSE 0 END) AS residentialCount,
              SUM(CASE WHEN property_type = 'Commercial' THEN 1 ELSE 0 END) AS commercialCount
            FROM enquiries`
          }
        },
        { type: 'close' }
      ]);

      const enquiries = mapRows(results[0]);
      const statsRow = mapRows(results[1])[0] || { total: 0, newCount: 0, residentialCount: 0, commercialCount: 0 };
      return { enquiries, stats: statsRow };
    },
    async updateEnquiry(id, { status, notes }) {
      await ensureSchema();
      const updates = [];
      const args = [];
      if (status !== undefined) {
        updates.push('status = ?');
        args.push(status);
      }
      if (notes !== undefined) {
        updates.push('notes = ?');
        args.push(notes);
      }
      args.push(id);
      const res = await execStatements([
        { type: 'execute', stmt: { sql: `UPDATE enquiries SET ${updates.join(', ')} WHERE id = ?`, args: toTursoArgs(args) } },
        { type: 'execute', stmt: { sql: 'SELECT * FROM enquiries WHERE id = ?', args: toTursoArgs([id]) } },
        { type: 'close' }
      ]);
      const row = mapRows(res[1])[0] || null;
      return row;
    }
  };
}

function createSqliteAdapter(dbFilePath) {
  const { DatabaseSync } = require('node:sqlite');
  fs.mkdirSync(path.dirname(dbFilePath), { recursive: true });
  const db = new DatabaseSync(dbFilePath);
  db.exec(`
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
  `);

  return {
    type: 'sqlite',
    async insertEnquiry(entry) {
      const existing = db.prepare('SELECT id FROM enquiries WHERE otp_session_id = ? LIMIT 1').get(entry.otpSessionId);
      if (existing) {
        throw Object.assign(new Error('This verification has already been used. Please verify again.'), { statusCode: 409 });
      }
      db.prepare(`
        INSERT INTO enquiries (
          reference_id, full_name, mobile, email, interested_project,
          property_type, message, source, otp_session_id, verified_at, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?)
      `).run(
        entry.referenceId,
        entry.fullName,
        entry.mobile,
        entry.email,
        entry.interestedProject,
        entry.propertyType,
        entry.message,
        entry.source,
        entry.otpSessionId,
        entry.verifiedAt,
        entry.createdAt
      );
    },
    async listEnquiries({ search, status, propertyType } = {}) {
      let sql = 'SELECT * FROM enquiries WHERE 1=1';
      const args = [];
      if (status && VALID_ENQUIRY_STATUSES.has(status)) {
        sql += ' AND status = ?';
        args.push(status);
      }
      if (propertyType && VALID_PROPERTY_TYPES.has(propertyType)) {
        sql += ' AND property_type = ?';
        args.push(propertyType);
      }
      if (search) {
        const like = `%${search.toLowerCase()}%`;
        sql += ' AND (LOWER(full_name) LIKE ? OR LOWER(email) LIKE ? OR mobile LIKE ? OR LOWER(interested_project) LIKE ? OR LOWER(reference_id) LIKE ?)';
        args.push(like, like, like, like, like);
      }
      sql += ' ORDER BY created_at DESC, id DESC';

      const enquiries = db.prepare(sql).all(...args);
      const stats = db.prepare(`
        SELECT
          COUNT(*) AS total,
          SUM(CASE WHEN status = 'New' THEN 1 ELSE 0 END) AS newCount,
          SUM(CASE WHEN property_type = 'Residential' THEN 1 ELSE 0 END) AS residentialCount,
          SUM(CASE WHEN property_type = 'Commercial' THEN 1 ELSE 0 END) AS commercialCount
        FROM enquiries
      `).get();
      return { enquiries, stats };
    },
    async updateEnquiry(id, { status, notes }) {
      const updates = [];
      const args = [];
      if (status !== undefined) {
        updates.push('status = ?');
        args.push(status);
      }
      if (notes !== undefined) {
        updates.push('notes = ?');
        args.push(notes);
      }
      args.push(id);
      const r = db.prepare(`UPDATE enquiries SET ${updates.join(', ')} WHERE id = ?`).run(...args);
      if (r.changes === 0) return null;
      return db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id);
    }
  };
}

function getStorage(env = process.env) {
  const tursoUrl = (env.TURSO_DATABASE_URL || '').trim();
  const tursoToken = (env.TURSO_AUTH_TOKEN || '').trim();
  if (tursoUrl && tursoToken) {
    return createTursoAdapter(tursoUrl, tursoToken);
  }
  const dbPath = env.VERCEL
    ? '/tmp/avenue.sqlite'
    : path.join(__dirname, '..', 'data', 'avenue.sqlite');
  return createSqliteAdapter(dbPath);
}

function isAdminAuthenticated(req, env = process.env) {
  const secret = getSecret(env);
  if (!secret) return false;
  const cookies = parseCookies(req);
  const raw = cookies.tabd_admin_session || req.headers?.['x-admin-token'] || '';
  const payload = verifySignedPayload(raw, secret);
  return Boolean(payload && payload.role === 'admin' && payload.exp > Date.now());
}

module.exports = {
  VALID_PROJECTS,
  VALID_PROPERTY_TYPES,
  VALID_ENQUIRY_STATUSES,
  getSecret,
  isMsg91Configured,
  isAdminConfigured,
  normalizeIndianMobile,
  maskMobile,
  isValidEmail,
  sha256Hex,
  timingSafeMatchHex,
  signPayload,
  verifySignedPayload,
  hashOtp,
  readJsonBody,
  sendJson,
  escapeCsvCell,
  dispatchMsg91Sms,
  getStorage,
  isAdminAuthenticated
};
