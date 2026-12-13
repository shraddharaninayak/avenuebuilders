# Integration guide: items that need client input or a backend

Status of each requirement in this build, and what is still needed.

| Requirement | Frontend | Needs |
|---|---|---|
| A. OTP enquiry form | Built and tested against a throwaway mock | Backend + SMS provider account (below) |
| B. Theme system | Done (`src/theme/theme.js`, `src/styles/variables.css`) | Nothing |
| C. Facts & Figures | Done, count-up, only figures already on the old About page | Client to supply any further verified figures |
| D. Awards & Certifications | Layout done; **no awards exist in the source material**, so the section shows a marked placeholder plus MahaRERA registrations | Client to supply awards/certificates (`src/data/awards.js`) |
| E. Loan calculator | Done (`/home-loan-calculator`), formula verified | Nothing |
| F. RERA projects | Done (`/rera-projects`) | RERA numbers for 11 projects (see below) |
| G. Articles / PR | Pages and card/detail components done; **no articles exist**, so an empty state shows | Client content (`src/data/articles.js`) |
| H. Live chat | Provider loader only, **no widget is shown until configured** | Provider account + ID (below) |

## A. OTP enquiry backend

The frontend (`src/services/api.js`, `src/components/EnquiryForm.jsx`) calls these JSON endpoints under `VITE_API_BASE_URL`.
Without that variable the form states that verification is not connected and cannot be submitted. No OTP is ever generated or checked in the browser.

### `POST /otp/send`
Request `{ "mobile": "9876543210", "purpose": "enquiry" }`
Response 200 `{ "requestId": "opaque", "expiresInSeconds": 300, "resendAfterSeconds": 30 }`
Errors: 400 `{message}` invalid number; 429 `{message, retryAfterSeconds}`.

### `POST /otp/verify`
Request `{ "requestId", "mobile", "otp" }`
Response 200 `{ "verificationToken": "opaque, single use, short-lived" }`; 400 `{message}` wrong or expired code; 429 too many attempts.

### `POST /enquiries`
Request `{ name, mobile, email, project, message, website, verificationToken }` (`website` is a honeypot: reject if non-empty).
Response 201 `{ ok: true }`. 401 `{ code: "INVALID_TOKEN", message }` makes the form ask for re-verification.

### Server-side requirements (not enforceable from the browser)
- Generate the OTP with a CSPRNG; store only a hash; bind it to `requestId` + mobile; single use.
- Expiry (suggest 5 min), max verify attempts per OTP (suggest 5), resend cooldown (the UI mirrors `resendAfterSeconds`), per-mobile and per-IP rate limits, CAPTCHA/bot protection if abused.
- `verificationToken` must be bound to the mobile number, expire quickly and be consumed by `/enquiries`, which must re-validate every field.
- Configure CORS for the site origin only. Deliver the enquiry (email/CRM/WhatsApp) from the server.
- SMS provider: needs an account and credentials supplied by the client. For India, transactional SMS generally requires DLT registration of the sender ID and OTP template with the operator; confirm with the chosen provider (e.g. MSG91, Twilio, Gupshup, Kaleyra). I have not integrated or tested any provider.

## H. Live chat (₹8,000/month = recurring third-party cost, not a development cost)

Set `VITE_CHAT_PROVIDER` and `VITE_CHAT_ID`; `src/components/LiveChat.jsx` then loads the vendor script after first paint. The vendor widget supplies the floating launcher, mobile layout and agent inbox.

| Provider | `VITE_CHAT_ID` |
|---|---|
| `tawk` | `<propertyId>/<widgetId>` |
| `crisp` | Website ID |
| `tidio` | Public key |
| `livechat` | License number |

Caveats: the script URLs follow each vendor's usual embed pattern from general knowledge; my doc search only confirmed Crisp's custom-site flow. **Copy the exact snippet from the chosen vendor's dashboard and adjust `PROVIDERS` if it differs.** Nothing was tested against a live account. Zoho SalesIQ and WhatsApp-first tools (e.g. AiSensy) were listed in my search for India but would need their own loader. Client must pick the vendor, create the account, confirm what ₹8,000/month covers (agents, seats, WhatsApp message fees) and provide the ID.

## F. RERA numbers
Shown only where printed in a project's own brochure page: Aura, Bliss, Commercial, Flora, Milestone. Open items:
- **Aaryana and Milestone brochures print the same number (P51600053718).** It is shown for Milestone ("Wing A") and withheld for Aaryana until verified.
- Flora's brochure reads "Applied for / P51600047890"; shown with a note.
- Missing: Urbania, Classico, Aaryana, Viraj, NX, Grandeur, Casa, One. Plotted layouts are excluded from the RERA list.
- No upcoming projects exist in the source material; the Upcoming tab shows an empty state.

## Other notes
- Facts: "10+ years" is the old site's "more than a decade's combined experience"; the company itself was established in 2019. Labelled accordingly.
- Theme: `applyTheme(overrides)` accepts a CMS-supplied palette; a dev-only console warning flags contrast below 4.5:1. The nine original brochure pages keep their own legacy CSS (loaded only on those routes) and do not follow the theme yet.
- SEO: titles, descriptions and Open Graph tags are set client-side per route. Social crawlers and some search bots do not run JS, so prerendering (or a host with prerender support) is recommended. Set `VITE_SITE_URL` for absolute OG URLs.
- Hosting must rewrite unknown paths to `index.html`.
- Images are the existing JPG/PNG assets (no conversion); below-the-fold images are lazy-loaded. The 29 MB hero video in `public/assets/hero/` is deliberately unused.
