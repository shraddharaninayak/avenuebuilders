const crypto = require('node:crypto');
const {
  getSecret,
  isMsg91Configured,
  normalizeIndianMobile,
  maskMobile,
  signPayload,
  verifySignedPayload,
  hashOtp,
  readJsonBody,
  sendJson,
  dispatchMsg91Sms
} = require('../../lib/vercel-backend');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }

  const secret = getSecret();
  if (!secret || !isMsg91Configured()) {
    return sendJson(res, 503, {
      ok: false,
      error: 'SMS OTP service is not configured. Add MSG91_AUTH_KEY, MSG91_TEMPLATE_ID, and OTP_HMAC_SECRET in environment variables.'
    });
  }

  try {
    const body = await readJsonBody(req);
    const mobile = normalizeIndianMobile(body.mobile);
    if (!mobile) {
      return sendJson(res, 400, { ok: false, error: 'Please enter a valid 10-digit Indian mobile number.' });
    }

    const now = Date.now();
    const expiryMinutes = Math.min(15, Math.max(1, parseInt(process.env.MSG91_OTP_EXPIRY_MINUTES || '5', 10) || 5));
    const cooldownSeconds = Math.min(120, Math.max(10, parseInt(process.env.OTP_COOLDOWN_SECONDS || '30', 10) || 30));

    let resendCount = 0;
    let challengeId = crypto.randomUUID();

    if (typeof body.sessionId === 'string' && body.sessionId.trim()) {
      const prev = verifySignedPayload(body.sessionId.trim(), secret);
      if (prev && prev.kind === 'otp_challenge' && prev.m === mobile) {
        if (now < prev.cd) {
          const retryAfterSeconds = Math.ceil((prev.cd - now) / 1000);
          return sendJson(res, 429, {
            ok: false,
            error: `Please wait ${retryAfterSeconds}s before requesting another OTP.`,
            retryAfterSeconds
          });
        }
        if ((prev.rc || 0) >= 3) {
          return sendJson(res, 429, {
            ok: false,
            error: 'Maximum resend attempts reached for this session. Please reload and try again.'
          });
        }
        resendCount = (prev.rc || 0) + 1;
        challengeId = prev.cid;
      }
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    await dispatchMsg91Sms(mobile, otp, expiryMinutes);

    const sessionId = signPayload({
      kind: 'otp_challenge',
      cid: challengeId,
      m: mobile,
      h: hashOtp(challengeId, mobile, otp, secret),
      exp: now + expiryMinutes * 60 * 1000,
      cd: now + cooldownSeconds * 1000,
      rc: resendCount
    }, secret);

    return sendJson(res, 200, {
      ok: true,
      sessionId,
      maskedMobile: maskMobile(mobile),
      expiresInSeconds: expiryMinutes * 60,
      cooldownSeconds
    });
  } catch (err) {
    return sendJson(res, err.statusCode || 500, {
      ok: false,
      error: err.message || 'Unable to send OTP right now.'
    });
  }
};
