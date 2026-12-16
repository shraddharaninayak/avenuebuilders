const { isMsg91Configured, isAdminConfigured, getSecret, sendJson } = require('../lib/vercel-backend');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }
  return sendJson(res, 200, {
    ok: true,
    provider: 'MSG91',
    runtime: 'vercel-serverless',
    smsConfigured: isMsg91Configured(),
    secretConfigured: Boolean(getSecret()),
    adminConfigured: isAdminConfigured(),
    persistentDbConfigured: Boolean(process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN)
  });
};
