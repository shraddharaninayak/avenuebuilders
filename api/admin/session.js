const { isAdminAuthenticated, sendJson } = require('../../lib/vercel-backend');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }
  return sendJson(res, 200, { authenticated: isAdminAuthenticated(req) });
};
