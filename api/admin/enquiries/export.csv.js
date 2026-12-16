const { isAdminAuthenticated, getStorage, escapeCsvCell, sendJson } = require('../../../lib/vercel-backend');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }
  if (!isAdminAuthenticated(req)) {
    return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
  }

  try {
    const storage = getStorage();
    const { enquiries } = await storage.listEnquiries({});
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
    for (const r of enquiries) {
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
  } catch (err) {
    return sendJson(res, err.statusCode || 500, { ok: false, error: err.message || 'Unable to export CSV.' });
  }
};
