const crypto = require('node:crypto');
const {
  VALID_PROJECTS,
  VALID_PROPERTY_TYPES,
  getSecret,
  normalizeIndianMobile,
  isValidEmail,
  verifySignedPayload,
  readJsonBody,
  sendJson,
  getStorage
} = require('../lib/vercel-backend');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }

  const secret = getSecret();
  if (!secret) {
    return sendJson(res, 503, { ok: false, error: 'Server verification secret is not configured.' });
  }

  try {
    const body = await readJsonBody(req);
    const fullName = String(body.fullName || '').trim();
    const mobile = normalizeIndianMobile(body.mobile);
    const email = String(body.email || '').trim();
    const interestedProject = String(body.interestedProject || '').trim();
    const propertyType = String(body.propertyType || '').trim();
    const message = String(body.message || '').trim().slice(0, 1500);
    const source = body.source === 'navbar-modal'
      ? 'navbar-modal'
      : body.source === 'chatbot'
        ? 'chatbot'
        : 'homepage';
    const verificationToken = String(body.verificationToken || '').trim();

    if (fullName.length < 2 || fullName.length > 120) {
      return sendJson(res, 400, { ok: false, error: 'Please enter your full name.' });
    }
    if (!mobile) {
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

    const verified = verifySignedPayload(verificationToken, secret);
    const now = Date.now();
    if (!verified || verified.kind !== 'verified_enquiry' || verified.m !== mobile || now > verified.exp) {
      return sendJson(res, 403, {
        ok: false,
        error: 'Mobile verification is invalid or expired. Please verify your mobile number again.'
      });
    }

    const createdAt = new Date(now).toISOString();
    const verifiedAt = new Date(verified.vAt || now).toISOString();
    const datePart = createdAt.slice(0, 10).replace(/-/g, '');
    const referenceId = `TABD-${datePart}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    const storage = getStorage();
    await storage.insertEnquiry({
      referenceId,
      fullName,
      mobile,
      email,
      interestedProject,
      propertyType,
      message,
      source,
      otpSessionId: verified.sid,
      verifiedAt,
      createdAt
    });

    return sendJson(res, 201, {
      ok: true,
      referenceId,
      submittedAt: createdAt
    });
  } catch (err) {
    return sendJson(res, err.statusCode || 500, {
      ok: false,
      error: err.message || 'Unable to save enquiry.'
    });
  }
};
