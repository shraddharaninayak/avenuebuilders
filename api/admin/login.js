const {
  getSecret,
  isAdminConfigured,
  sha256Hex,
  timingSafeMatchHex,
  signPayload,
  readJsonBody,
  sendJson
} = require('../../lib/vercel-backend');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }

  const secret = getSecret();
  if (!secret || !isAdminConfigured()) {
    return sendJson(res, 503, {
      ok: false,
      error: 'Admin authentication is not configured. Set ADMIN_PASSWORD and OTP_HMAC_SECRET in environment variables.'
    });
  }

  try {
    const body = await readJsonBody(req);
    const submittedPass = String(body.password || '');
    const expectedPass = (process.env.ADMIN_PASSWORD || '').trim();

    if (!timingSafeMatchHex(sha256Hex(submittedPass), sha256Hex(expectedPass))) {
      return sendJson(res, 401, { ok: false, error: 'Invalid admin password.' });
    }

    const ttlSeconds = 12 * 60 * 60;
    const token = signPayload({
      role: 'admin',
      exp: Date.now() + ttlSeconds * 1000
    }, secret);

    const isHttps = req.headers?.['x-forwarded-proto'] === 'https' || process.env.VERCEL === '1';
    const secureFlag = isHttps ? '; Secure' : '';
    const cookie = `tabd_admin_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict${secureFlag}; Max-Age=${ttlSeconds}`;
    return sendJson(res, 200, { ok: true }, { 'Set-Cookie': cookie });
  } catch (err) {
    return sendJson(res, err.statusCode || 500, { ok: false, error: err.message || 'Unable to sign in.' });
  }
};
