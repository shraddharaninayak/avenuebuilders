// Client for the enquiry/OTP backend. See docs/BACKEND_INTEGRATION.md for the contract the server must implement.
// With no VITE_API_BASE_URL the form reports the service as not connected; nothing is simulated.
const BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
export const apiConfigured = Boolean(BASE);

export class ApiError extends Error {
  constructor(message, { status = 0, code = '', retryAfter = 0 } = {}) { super(message); Object.assign(this, { status, code, retryAfter }); }
}

async function post(path, body) {
  if (!apiConfigured) throw new ApiError('The verification service is not connected yet.', { code: 'NOT_CONFIGURED' });
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(`${BASE}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
    let data = {};
    try { data = await res.json(); } catch { /* non-JSON error body */ }
    if (!res.ok) {
      throw new ApiError(data.message || (res.status === 429 ? 'Too many attempts. Please try again shortly.' : 'Something went wrong. Please try again.'),
        { status: res.status, code: data.code || '', retryAfter: Number(data.retryAfterSeconds || res.headers.get('Retry-After') || 0) });
    }
    return data;
  } catch (e) {
    if (e instanceof ApiError) throw e;
    throw new ApiError(e.name === 'AbortError' ? 'The request timed out. Please try again.' : 'Could not reach the server. Check your connection and try again.', { code: 'NETWORK' });
  } finally { clearTimeout(timer); }
}

export const sendOtp = (mobile) => post('/otp/send', { mobile, purpose: 'enquiry' });            // -> { requestId, expiresInSeconds, resendAfterSeconds }
export const verifyOtp = (requestId, mobile, otp) => post('/otp/verify', { requestId, mobile, otp }); // -> { verificationToken }
export const submitEnquiry = (payload) => post('/enquiries', payload);                          // payload includes verificationToken
