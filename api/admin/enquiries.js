const { URL } = require('node:url');
const { isAdminAuthenticated, getStorage, sendJson } = require('../../lib/vercel-backend');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }
  if (!isAdminAuthenticated(req)) {
    return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
  }

  try {
    const reqUrl = new URL(req.url, 'http://localhost');
    const search = (reqUrl.searchParams.get('search') || '').trim();
    const status = (reqUrl.searchParams.get('status') || '').trim();
    const propertyType = (reqUrl.searchParams.get('propertyType') || '').trim();

    const storage = getStorage();
    const { enquiries, stats } = await storage.listEnquiries({ search, status, propertyType });
    return sendJson(res, 200, { ok: true, enquiries, stats });
  } catch (err) {
    return sendJson(res, err.statusCode || 500, { ok: false, error: err.message || 'Unable to fetch enquiries.' });
  }
};
