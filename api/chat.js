const {
  readJsonBody,
  sendJson
} = require('../lib/vercel-backend');
const {
  sanitizeHistory,
  generateAvenueChatReply,
  checkMemoryChatRateLimit
} = require('../lib/avenue-ai');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }

  const clientIp = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown')
    .split(',')[0]
    .trim();

  const rateCheck = checkMemoryChatRateLimit(clientIp, 20, 10 * 60 * 1000);
  if (!rateCheck.allowed) {
    return sendJson(res, 429, {
      ok: false,
      error: `Too many chat requests. Please try again in ${rateCheck.retryAfterSeconds} seconds.`,
      retryAfterSeconds: rateCheck.retryAfterSeconds
    }, { 'Retry-After': String(rateCheck.retryAfterSeconds) });
  }

  try {
    const body = await readJsonBody(req, 32 * 1024);
    const message = String(body.message || '').trim();
    if (!message || message.length > 800) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Please enter a message between 1 and 800 characters.'
      });
    }

    const history = sanitizeHistory(body.history);
    const aiResult = await generateAvenueChatReply({ message, history, env: process.env });

    return sendJson(res, 200, {
      ok: true,
      reply: aiResult.reply,
      suggestedProject: aiResult.suggestedProject,
      showEnquireCta: aiResult.showEnquireCta,
      links: aiResult.links,
      followUps: aiResult.followUps
    });
  } catch (err) {
    const status = err.statusCode || 500;
    return sendJson(res, status, {
      ok: false,
      code: err.code || undefined,
      error: err.message || 'Unable to process your request right now.'
    });
  }
};
