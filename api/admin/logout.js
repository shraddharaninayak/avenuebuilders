const { sendJson } = require('../../lib/vercel-backend');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }
  const isHttps = req.headers?.['x-forwarded-proto'] === 'https' || process.env.VERCEL === '1';
  const secureFlag = isHttps ? '; Secure' : '';
  return sendJson(res, 200, { ok: true }, {
    'Set-Cookie': `tabd_admin_session=; Path=/; HttpOnly; SameSite=Strict${secureFlag}; Max-Age=0`
  });
};
