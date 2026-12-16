const {
  getSecret,
  normalizeIndianMobile,
  maskMobile,
  signPayload,
  verifySignedPayload,
  hashOtp,
  timingSafeMatchHex,
  readJsonBody,
  sendJson
} = require('../../lib/vercel-backend');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }

  const secret = getSecret();
  if (!secret) {
    return sendJson(res, 503, { ok: false, error: 'OTP verification secret is not configured.' });
  }

  try {
    const body = await readJsonBody(req);
    const mobile = normalizeIndianMobile(body.mobile);
    const otp = String(body.otp || '').trim();
    const sessionToken = String(body.sessionId || '').trim();

    if (!sessionToken || !mobile || !/^\d{6}$/.test(otp)) {
      return sendJson(res, 400, { ok: false, error: 'Please enter the valid 6-digit OTP sent to your mobile.' });
    }

    const challenge = verifySignedPayload(sessionToken, secret);
    if (!challenge || challenge.kind !== 'otp_challenge' || challenge.m !== mobile) {
      return sendJson(res, 404, {
        ok: false,
        error: 'OTP session not found or mobile number changed. Please request a new OTP.'
      });
    }

    const now = Date.now();
    if (now > challenge.exp) {
      return sendJson(res, 410, { ok: false, error: 'OTP has expired. Please request a fresh OTP.' });
    }

    const candidateHash = hashOtp(challenge.cid, mobile, otp, secret);
    if (!timingSafeMatchHex(candidateHash, challenge.h)) {
      return sendJson(res, 400, { ok: false, error: 'Incorrect OTP. Please verify and try again.' });
    }

    const verificationToken = signPayload({
      kind: 'verified_enquiry',
      sid: challenge.cid,
      m: mobile,
      vAt: now,
      exp: now + 30 * 60 * 1000
    }, secret);

    return sendJson(res, 200, {
      ok: true,
      verificationToken,
      verifiedMobile: maskMobile(mobile)
    });
  } catch (err) {
    return sendJson(res, err.statusCode || 500, {
      ok: false,
      error: err.message || 'Unable to verify OTP.'
    });
  }
};
