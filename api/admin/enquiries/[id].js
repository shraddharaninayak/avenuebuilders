const {
  VALID_ENQUIRY_STATUSES,
  isAdminAuthenticated,
  readJsonBody,
  getStorage,
  sendJson
} = require('../../../lib/vercel-backend');

module.exports = async (req, res) => {
  if (req.method !== 'PATCH') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }
  if (!isAdminAuthenticated(req)) {
    return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
  }

  try {
    const rawId = req.query?.id || String(req.url || '').split('?')[0].split('/').pop();
    const id = parseInt(rawId, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return sendJson(res, 400, { ok: false, error: 'Invalid enquiry ID.' });
    }

    const body = await readJsonBody(req);
    const updates = {};
    if (body.status !== undefined) {
      if (!VALID_ENQUIRY_STATUSES.has(body.status)) {
        return sendJson(res, 400, { ok: false, error: 'Invalid status value.' });
      }
      updates.status = body.status;
    }
    if (body.notes !== undefined) {
      updates.notes = String(body.notes).slice(0, 1000);
    }
    if (Object.keys(updates).length === 0) {
      return sendJson(res, 400, { ok: false, error: 'No updates supplied.' });
    }

    const storage = getStorage();
    const enquiry = await storage.updateEnquiry(id, updates);
    if (!enquiry) {
      return sendJson(res, 404, { ok: false, error: 'Enquiry not found.' });
    }
    return sendJson(res, 200, { ok: true, enquiry });
  } catch (err) {
    return sendJson(res, err.statusCode || 500, { ok: false, error: err.message || 'Unable to update enquiry.' });
  }
};
