import { useEffect, useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { apiConfigured, sendOtp, verifyOtp, submitEnquiry } from '../services/api.js';

const MOBILE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const OPTIONS = [
  'General Enquiry',
  ...projects.filter((p) => p.type !== 'Plotted Layout').map((p) => p.name),
  'Plotted Layouts', 'Property Trading & Advisory',
];
const EMPTY = { name: '', mobile: '', email: '', project: 'General Enquiry', message: '', website: '' };
const IDLE = { phase: 'idle', requestId: '', expiresAt: 0, resendAt: 0, token: '', code: '', error: '' };

const secs = (t, now) => Math.max(0, Math.ceil((t - now) / 1000));

export default function EnquiryForm() {
  const uid = useId();
  const [params] = useSearchParams();
  const [v, setV] = useState(() => {
    const q = (params.get('project') || '').toLowerCase().replace(/-/g, ' ');
    const hit = q && OPTIONS.find((o) => o.toLowerCase().replace(/^the avenue /, '') === q || o.toLowerCase() === q);
    return { ...EMPTY, project: hit || EMPTY.project };
  });
  const [errors, setErrors] = useState({});
  const [otp, setOtp] = useState(IDLE);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [done, setDone] = useState(false);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (otp.phase !== 'sent' && otp.resendAt <= Date.now()) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [otp.phase, otp.resendAt]);

  const set = (k) => (e) => {
    const value = k === 'mobile' ? e.target.value.replace(/\D/g, '').slice(0, 10) : e.target.value;
    setV((s) => ({ ...s, [k]: value }));
    setErrors((s) => ({ ...s, [k]: '' }));
    if (k === 'mobile' && otp.phase !== 'idle') setOtp(IDLE); // verification belongs to a specific number
  };

  const validate = (keys) => {
    const e = {};
    if (keys.includes('name') && v.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (keys.includes('mobile') && !MOBILE_RE.test(v.mobile)) e.mobile = 'Enter a valid 10-digit Indian mobile number.';
    if (keys.includes('email') && !EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.';
    if (keys.includes('message') && v.message.length > 1000) e.message = 'Please keep your message under 1000 characters.';
    setErrors((s) => ({ ...s, ...e }));
    return Object.keys(e).length === 0;
  };

  const requestOtp = async () => {
    if (!validate(['mobile'])) return;
    setOtp((o) => ({ ...o, error: '' })); setBusy(true);
    try {
      const r = await sendOtp(v.mobile);
      const t = Date.now();
      setNow(t);
      setOtp({ ...IDLE, phase: 'sent', requestId: r.requestId, expiresAt: t + r.expiresInSeconds * 1000, resendAt: t + r.resendAfterSeconds * 1000 });
    } catch (e) {
      setOtp((o) => ({ ...o, phase: o.phase === 'sent' ? 'sent' : 'idle', error: e.message, resendAt: e.retryAfter ? Date.now() + e.retryAfter * 1000 : o.resendAt }));
    } finally { setBusy(false); }
  };

  const confirmOtp = async () => {
    if (!/^\d{4,8}$/.test(otp.code)) { setOtp((o) => ({ ...o, error: 'Enter the code sent to your mobile.' })); return; }
    setBusy(true); setOtp((o) => ({ ...o, error: '' }));
    try {
      const r = await verifyOtp(otp.requestId, v.mobile, otp.code);
      setOtp((o) => ({ ...o, phase: 'verified', token: r.verificationToken, code: '' }));
    } catch (e) { setOtp((o) => ({ ...o, error: e.message })); }
    finally { setBusy(false); }
  };

  const submit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate(['name', 'mobile', 'email', 'message'])) return;
    if (otp.phase !== 'verified') { setFormError('Please verify your mobile number with the OTP before submitting.'); return; }
    setBusy(true);
    try {
      await submitEnquiry({ name: v.name.trim(), mobile: v.mobile, email: v.email.trim(), project: v.project, message: v.message.trim(), website: v.website, verificationToken: otp.token });
      setDone(true); setV(EMPTY); setOtp(IDLE);
    } catch (err) {
      setFormError(err.message);
      if (err.code === 'INVALID_TOKEN' || err.status === 401) setOtp(IDLE); // token expired or already used: verify again
    } finally { setBusy(false); }
  };

  if (done) {
    return (
      <div className="status status--ok" role="status">
        <strong>Thank you. Your enquiry has been received.</strong>
        <p style={{ margin: '0.5rem 0 0' }}>Our relationship managers will respond promptly.</p>
        <button type="button" className="link-arrow" style={{ background: 'none', border: 0, marginTop: '1rem', color: 'inherit', borderBottom: '1px solid var(--color-accent)' }} onClick={() => setDone(false)}>Send another enquiry</button>
      </div>
    );
  }

  const cooldown = secs(otp.resendAt, now);
  const remaining = secs(otp.expiresAt, now);
  const expired = otp.phase === 'sent' && remaining === 0;
  const fid = (k) => `${uid}-${k}`;
  const err = (k) => errors[k] && <span className="field__err" id={`${fid(k)}-e`} role="alert">{errors[k]}</span>;
  const aria = (k) => ({ 'aria-invalid': Boolean(errors[k]), 'aria-describedby': errors[k] ? `${fid(k)}-e` : undefined });

  return (
    <form className="form" onSubmit={submit} noValidate>
      {!apiConfigured && <p className="status" role="status">Mobile verification is not connected yet, so enquiries cannot be submitted online. Please call us on the numbers listed on the Contact page.</p>}
      <div className="form__row form__row--2">
        <div className="field"><label htmlFor={fid('name')}>Full name</label>
          <input id={fid('name')} name="name" autoComplete="name" required value={v.name} onChange={set('name')} {...aria('name')} />{err('name')}</div>
        <div className="field"><label htmlFor={fid('email')}>Email address</label>
          <input id={fid('email')} name="email" type="email" autoComplete="email" required value={v.email} onChange={set('email')} {...aria('email')} />{err('email')}</div>
      </div>

      <div className="field">
        <label htmlFor={fid('mobile')}>Mobile number</label>
        <div className="field__inline">
          <input id={fid('mobile')} name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" required value={v.mobile} onChange={set('mobile')} disabled={otp.phase === 'verified'} {...aria('mobile')} />
          {otp.phase === 'verified'
            ? <span className="verified" role="status">✓ Verified</span>
            : <button type="button" className="btn btn--outline btn--sm" onClick={requestOtp} disabled={busy || !apiConfigured || cooldown > 0}>
              {cooldown > 0 ? `Resend in ${cooldown}s` : otp.phase === 'sent' ? 'Resend OTP' : 'Send OTP'}</button>}
        </div>
        {err('mobile')}
      </div>

      {otp.phase === 'sent' && (
        <div className="field">
          <label htmlFor={fid('otp')}>One-time password</label>
          <div className="field__inline">
            <input id={fid('otp')} inputMode="numeric" autoComplete="one-time-code" maxLength={8} value={otp.code} onChange={(e) => setOtp((o) => ({ ...o, code: e.target.value.replace(/\D/g, ''), error: '' }))} aria-describedby={fid('otp-h')} />
            <button type="button" className="btn btn--outline btn--sm" onClick={confirmOtp} disabled={busy || expired}>Verify</button>
          </div>
          <span className="field__hint" id={fid('otp-h')} aria-live="polite">{expired ? 'This code has expired. Request a new one.' : `Code sent to +91 ${v.mobile}. Expires in ${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}.`}</span>
        </div>
      )}
      {otp.error && <span className="field__err" role="alert">{otp.error}</span>}

      <div className="field"><label htmlFor={fid('project')}>Interested project</label>
        <select id={fid('project')} name="project" value={v.project} onChange={set('project')}>{OPTIONS.map((o) => <option key={o}>{o}</option>)}</select></div>
      <div className="field"><label htmlFor={fid('message')}>Message</label>
        <textarea id={fid('message')} name="message" rows={4} value={v.message} onChange={set('message')} {...aria('message')} />{err('message')}</div>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={v.website} onChange={set('website')} />

      {formError && <p className="status" role="alert">{formError}</p>}
      <div><button className="btn" type="submit" disabled={busy || !apiConfigured || otp.phase !== 'verified'}>{busy && otp.phase === 'verified' ? 'Submitting…' : 'Submit enquiry'}</button>
        {otp.phase !== 'verified' && apiConfigured && <p className="field__hint" style={{ marginTop: '0.75rem' }}>Verify your mobile number to enable submission.</p>}</div>
    </form>
  );
}
