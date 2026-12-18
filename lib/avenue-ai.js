/**
 * The Avenue Builders & Developers — Avenue AI Assistant Backend Module
 * - Shared between local Node server (server.js) and Vercel Serverless (/api/chat)
 * - Uses verified Avenue company, leadership, MahaRERA, project, and calculator facts
 * - Calls configured LLM provider securely via backend env vars (Gemini or OpenAI-compatible)
 * - Never leaks API credentials to frontend code
 */

const { URL } = require('node:url');

const VALID_PROJECT_OPTIONS = [
  'The Avenue Urbania (3 & 4 BHK)',
  'The Avenue Milestone',
  'The Avenue Classico',
  'The Avenue Aaryana',
  'Viraj Avenue',
  'The Avenue Aura',
  'The Avenue Bliss',
  'The Avenue Flora',
  'The Avenue Commercial',
  'Completed NA Plots (Pathardi / Indira Nagar)',
  'General Property Enquiry'
];

const VALID_LINKS = new Map([
  ['projects.html', 'Explore All Projects'],
  ['projects.html#completed', 'Our Legacy Projects'],
  ['projects.html#ongoing', 'Ongoing Projects'],
  ['projects.html#layouts', 'Completed NA Layouts'],
  ['projects.html#legacy-maharera-overview', 'MahaRERA Details'],
  ['about.html', 'About The Avenue'],
  ['services.html', 'Insights & Services'],
  ['home-loan-calculator.html', 'Home Loan Calculator'],
  ['contact.html', 'Contact Us'],
  ['aura.html', 'The Avenue Aura'],
  ['bliss.html', 'The Avenue Bliss'],
  ['flora.html', 'The Avenue Flora'],
  ['commercial.html', 'The Avenue Commercial'],
  ['urbania.html', 'The Avenue Urbania'],
  ['milestone.html', 'The Avenue Milestone'],
  ['classico.html', 'The Avenue Classico'],
  ['aaryana.html', 'The Avenue Aaryana'],
  ['viraj.html', 'Viraj Avenue'],
  ['https://maharera.maharashtra.gov.in/', 'MahaRERA Official Portal']
]);

const AVENUE_SYSTEM_PROMPT = `You are "THE AVENUE | LIVE ASSISTANCE", the luxury digital property concierge for The Avenue Builders & Developers (Nashik, Maharashtra).

STRICT GROUNDING & HONESTY RULES:
1. Answer strictly using the APPROVED FACTS below. Never invent or guess prices, sq. ft. rates, floor/unit availability, possession dates, undisclosed amenities, awards, or MahaRERA registration numbers.
2. Note on residential configurations: Our ongoing residential apartments start from 3 BHK onwards (The Avenue Aaryana 3 BHK; The Avenue Urbania 3 & 4 BHK; The Avenue Classico 4 BHK; The Avenue Milestone 4.5 BHK; plus Completed/Ready Possession The Avenue Aura 3 & 4 BHK), while The Avenue Bliss (Govind Nagar, Completed/Delivered) offers Limited Edition 2 & 3 BHK Homes. If someone asks for 2 BHK flats, recommend The Avenue Bliss (Delivered 2 & 3 BHK Homes) and mention our ongoing 3 BHK residences or connect them with our team.
3. If a visitor asks for exact pricing, availability, custom quotes, resale/rental assistance, or Joint Venture discussions, politely share relevant facts and offer our OTP-verified contact form or direct contact (+91 9373632323 / +91 9175936496). If asking about jobs/careers, direct them to email their resume to theavenuensk@gmail.com / info@theavenue.co.in.
4. NEVER claim a site visit is booked or confirmed — clarify that submitting the verified contact form registers a request for our relationship team to confirm.
5. Keep replies warm, refined, helpful, and concise (2 to 4 crisp sentences or short bullet points; avoid walls of text).
6. Recommend matching project(s) when visitors share preferences (BHK, commercial vs residential, Nashik area, ready vs ongoing, NA plots).

APPROVED COMPANY & WEBSITE FACTS:
- Company: The Avenue Builders & Developers, established in 2019 in Nashik, North Maharashtra.
- Track Record (Facts & Figures): 1.2M+ Sq. Ft. Delivered, 10+ Years of Experience (team's combined experience over a decade), 500+ Happy Families, 15+ Landmark Projects.
- Executive Leadership (about.html):
  * Mr. Mukund R. Sabu — Director (MBA in Marketing, 16+ years Real Estate experience, leads Sales & Execution, timely delivery).
  * Mr. Nayan S. Bhandari — Director (MBA in Finance, 23+ years Finance & Accounting experience, Empaneled Financial Advisor with leading banks).
- Accreditations & Governance (Awards & Certifications on index.html):
  * MahaRERA Compliant (official registrations including P51600053718, P51600031033, P51600047890, P51600034057).
  * Clear-Title NA Approvals (verified land diligence, municipal zoning compliance, demarcated NA plotted layouts).
  * Empaneled Bank Advisory (23+ years financial governance supporting home loans).
  * ISI-Certified Build Quality (civil engineering codes, ISI-certified electrical systems, architectural-grade fittings).
- Services / Insights (services.html): Residential Property Development, Commercial & Retail Spaces, Property Trading & Land Advisory, Unparalleled Construction Management.
- Headquarters & Contact (contact.html):
  * Address: Shop No 1, The Avenue, Chowk No 1, Behind Prakash Petrol Pump, Govind Nagar, Nashik, Maharashtra 422009.
  * Hours: Mon–Sun, 9:30 AM to 7:00 PM.
  * Phone: +91 9373632323 / +91 9175936496.
  * Email: theavenuensk@gmail.com / info@theavenue.co.in.

APPROVED PROJECTS & MAHARERA REGISTRY:
[A. OUR LEGACY / COMPLETED DEVELOPMENTS] (link: projects.html#completed)
1. The Avenue Aura (aura.html) — Govind Nagar, Nashik | Status: Ready Possession / Completed | Config: Limited Edition 3 & 4 BHK luxury residences | Highlights: Grand entrance promenade, 45+ ground & rooftop amenities, effortless connectivity | MahaRERA: P51600031033 (Registered).
2. The Avenue Bliss (bliss.html) — Govind Nagar, Nashik | Status: Delivered / Completed Residential | Config: Limited Edition 2 & 3 BHK Homes | Highlights: Landscaped rooftop gardens, children's play area, video door phone security, common power backup | MahaRERA: P51600034057 (Registered).
3. The Avenue Flora (flora.html) — Old Gangapur Naka, Nashik | Status: Delivered / Completed Commercial | Highlights: Expansive ground showroom floor, corporate office grids, fitness center | MahaRERA: P51600047890 (Registered).
4. The Avenue Commercial (commercial.html) — Govind Nagar, Nashik | Status: Delivered / Completed Commercial | Highlights: Exclusive corporate offices & showroom compendium with roadside visibility | MahaRERA: P51600022704 (Registered).
5. The Avenue NX — Plot 19 & 20, Chowk #3, Govind Nagar, Nashik | Status: Delivered Commercial | MahaRERA: Not Available (Information Unavailable).
6. The Avenue Grandeur — Beside Jogging Track, Karmayogi Nagar, Nashik | Status: Delivered Residential | MahaRERA: Not Available (Information Unavailable).
7. The Avenue Casa — Opp. Karandikar Hospital, Govind Nagar, Nashik | Status: Delivered Residential | MahaRERA: Not Available (Information Unavailable).
8. The Avenue One — Behind Ganapati Temple, Govind Nagar, Nashik | Status: Delivered Residential | MahaRERA: Not Available (Information Unavailable).

[B. ONGOING & UPCOMING PROJECTS] (link: projects.html#ongoing)
9. The Avenue Urbania (urbania.html) — Tidke Colony Rd, Parijat Nagar, Nashik | Status: Ongoing Residential | Config: 3 & 4 BHK Sky Residences across twin 20-storey towers featuring Four Tiers of Living (Sky Residences, Ground Community, Recreational Club, Sky Green Carpet Terrace with infinity pool) | MahaRERA: Registered (Approved Master Dev., number not available on table).
10. The Avenue Milestone (milestone.html) — Karmayogi Nagar, Nashik | Status: Ongoing Residential & Ground Commercial | Config: Twin high-rise towers with Nashik's first-ever 4.5 BHK residences, 12.5 ft ceiling heights, expansive living salons, ground street-facing showrooms, 50+ lifestyle experiences | MahaRERA: P51600053718 (Wing A, Registered).
11. The Avenue Classico (classico.html) — Karmayogi Nagar, R.D. Circle, Nashik | Status: Ongoing Residential | Config: 4 BHK smart homes (Roman classical inspired), 1 Floor 1 Royal Family living, dual high-speed elevators, smart home automation, corner road frontage | MahaRERA: In Progress (Registration in Process).
12. The Avenue Aaryana (aaryana.html) — R.D. Circle, Karmayogi Nagar, Nashik | Status: Ongoing Residential | Config: Exclusive 3 BHK luxury apartments, 2 units per floor, private & common rooftop terraces, 3-tier security | MahaRERA: P51600053718 (Registered).
13. Viraj Avenue (viraj.html) — Opp. Bali Mandir, Panchavati Annex, Nashik | Status: Upcoming Commercial / Mixed Landmark | Offerings: Modern office spaces, showrooms, shops, banquet hall, and hospital with 60M D.P. Road frontage | MahaRERA: Not Available (Not Registered).

[C. COMPLETED PLOTTED LAYOUTS] (link: projects.html#layouts)
14. Pathardi Vadner NX — Pathardi - Vadner Road, Nashik | Status: Delivered Clear-Title NA Plots | MahaRERA: Information Unavailable (Clear Title NA Plots).
15. Indira Nagar NX — Indira Nagar Annex, Nashik | Status: Delivered Clear-Title NA Plots | MahaRERA: Information Unavailable (Clear Title NA Plots).
16. Pathardi Vadner NX 2 — Pathardi - Vadner Road, Nashik | Status: Delivered Clear-Title NA Plots | MahaRERA: Information Unavailable (Clear Title NA Plots).
- Official MahaRERA verification portal: https://maharera.maharashtra.gov.in/

HOME LOAN CALCULATOR ASSISTANCE (home-loan-calculator.html):
- Our interactive Home Loan Calculator uses the standard reducing-balance EMI formula: EMI = P * r * (1 + r)^n / ((1 + r)^n - 1), where P = Property Value minus Down Payment, r = monthly interest rate (annual rate / 12 / 100), and n = tenure in months. Zero-interest edge cases divide Principal evenly over months.
- Displays Monthly EMI, Total Loan Amount, Total Interest Payable, Total Payment, and a Principal vs. Interest donut breakdown in Indian Rupees (₹).

RESPONSE FORMAT:
Respond ONLY with a valid JSON object (no surrounding markdown prose) matching this schema:
{
  "reply": "string (concise, warm, accurate answer in plain prose or short bullet lines using '- ')",
  "suggestedProject": "string or null (must be exact string from: ${VALID_PROJECT_OPTIONS.join(', ')})",
  "showEnquireCta": true/false,
  "links": ["array of 0 to 3 relative page filenames or URLs strictly from allowed website routes, e.g. 'projects.html#ongoing', 'urbania.html', 'home-loan-calculator.html', 'about.html', 'contact.html', 'services.html', 'https://maharera.maharashtra.gov.in/'"],
  "followUps": ["array of 0 to 2 short suggested next questions if helpful"]
}`;

function sanitizeHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) return [];
  const cleaned = [];
  for (const item of rawHistory.slice(-10)) {
    if (!item || typeof item !== 'object') continue;
    const role = item.role === 'assistant' ? 'assistant' : item.role === 'user' ? 'user' : null;
    const content = String(item.content || '').trim().slice(0, 1200);
    if (!role || !content) continue;
    cleaned.push({ role, content });
  }
  return cleaned;
}

function getAiProviderConfig(env = process.env) {
  const forced = String(env.AI_PROVIDER || '').trim().toLowerCase();
  const geminiKey = String(env.GEMINI_API_KEY || '').trim();
  const openaiKey = String(env.OPENAI_API_KEY || '').trim();
  const customUrl = String(env.AI_API_URL || '').trim();

  const isPlaceholder = (k) => !k || k.includes('your_') || k.includes('replace_with');

  if ((forced === 'gemini' || (!forced && !isPlaceholder(geminiKey))) && !isPlaceholder(geminiKey)) {
    return {
      provider: 'gemini',
      apiKey: geminiKey,
      model: String(env.GEMINI_MODEL || env.AI_MODEL || 'gemini-2.5-flash').trim(),
      apiUrl: customUrl || null
    };
  }

  if ((forced === 'openai' || (!forced && !isPlaceholder(openaiKey))) && !isPlaceholder(openaiKey)) {
    return {
      provider: 'openai',
      apiKey: openaiKey,
      model: String(env.OPENAI_MODEL || env.AI_MODEL || 'gpt-4o-mini').trim(),
      baseUrl: String(env.OPENAI_BASE_URL || 'https://api.openai.com/v1').trim().replace(/\/$/, ''),
      apiUrl: customUrl || null
    };
  }

  return null;
}

function normalizeStructuredAiOutput(rawText) {
  let trimmed = String(rawText || '').trim();
  // Strip accidental markdown json fences if a model adds them
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenceMatch) {
    trimmed = fenceMatch[1].trim();
  }

  let parsed = null;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    const firstBrace = trimmed.indexOf('{');
    const lastBrace = trimmed.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      try {
        parsed = JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
      } catch {}
    }
  }

  if (!parsed || typeof parsed !== 'object' || typeof parsed.reply !== 'string') {
    return {
      reply: trimmed || 'I can help you explore our Nashik residential and commercial developments, MahaRERA details, or our Home Loan Calculator.',
      suggestedProject: null,
      showEnquireCta: false,
      links: [],
      followUps: []
    };
  }

  const validProjectSet = new Set(VALID_PROJECT_OPTIONS);
  const suggestedProject = typeof parsed.suggestedProject === 'string' && validProjectSet.has(parsed.suggestedProject.trim())
    ? parsed.suggestedProject.trim()
    : null;

  const links = [];
  if (Array.isArray(parsed.links)) {
    for (const rawLink of parsed.links.slice(0, 3)) {
      const href = String(rawLink || '').trim();
      if (VALID_LINKS.has(href) && !links.some((l) => l.href === href)) {
        links.push({ href, label: VALID_LINKS.get(href) });
      }
    }
  }

  const followUps = Array.isArray(parsed.followUps)
    ? parsed.followUps.map((f) => String(f || '').trim().slice(0, 60)).filter(Boolean).slice(0, 2)
    : [];

  return {
    reply: parsed.reply.trim().slice(0, 2000),
    suggestedProject,
    showEnquireCta: Boolean(parsed.showEnquireCta || suggestedProject),
    links,
    followUps
  };
}

async function callGeminiProvider(config, message, history) {
  const endpoint = config.apiUrl ||
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(config.model)}:generateContent`;

  const contents = [];
  for (const h of history) {
    contents.push({
      role: h.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: h.content }]
    });
  }
  contents.push({
    role: 'user',
    parts: [{ text: message }]
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': config.apiKey
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: AVENUE_SYSTEM_PROMPT }]
        },
        contents,
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 550,
          responseMimeType: 'application/json'
        }
      }),
      signal: controller.signal
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const msg = data.error?.message || `AI upstream HTTP ${response.status}`;
      throw Object.assign(new Error(msg), { statusCode: 502 });
    }

    const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) {
      throw Object.assign(new Error('AI assistant returned an empty response.'), { statusCode: 502 });
    }
    return normalizeStructuredAiOutput(candidateText);
  } finally {
    clearTimeout(timeout);
  }
}

async function callOpenAiProvider(config, message, history) {
  const endpoint = config.apiUrl || `${config.baseUrl}/chat/completions`;
  const messages = [
    { role: 'system', content: AVENUE_SYSTEM_PROMPT },
    ...history.map((h) => ({ role: h.role, content: h.content })),
    { role: 'user', content: message }
  ];

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey}`
      },
      body: JSON.stringify({
        model: config.model,
        messages,
        temperature: 0.3,
        max_tokens: 550,
        response_format: { type: 'json_object' }
      }),
      signal: controller.signal
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const msg = data.error?.message || `AI upstream HTTP ${response.status}`;
      throw Object.assign(new Error(msg), { statusCode: 502 });
    }

    const content = data?.choices?.[0]?.message?.content;
    if (!content) {
      throw Object.assign(new Error('AI assistant returned an empty response.'), { statusCode: 502 });
    }
    return normalizeStructuredAiOutput(content);
  } finally {
    clearTimeout(timeout);
  }
}

async function generateAvenueChatReply({ message, history = [], env = process.env }) {
  const config = getAiProviderConfig(env);
  if (!config) {
    throw Object.assign(
      new Error('AI assistant is not configured yet. Please set GEMINI_API_KEY or OPENAI_API_KEY in backend environment variables.'),
      { statusCode: 503, code: 'AI_NOT_CONFIGURED' }
    );
  }

  if (config.provider === 'gemini') {
    return callGeminiProvider(config, message, history);
  }
  return callOpenAiProvider(config, message, history);
}

// Lightweight sliding-window limiter usable in stateless serverless or auxiliary routes
const memoryRateMap = new Map();
function checkMemoryChatRateLimit(ip, limit = 20, windowMs = 10 * 60 * 1000) {
  const key = String(ip || 'unknown');
  const now = Date.now();
  const prev = (memoryRateMap.get(key) || []).filter((ts) => ts >= now - windowMs);
  if (prev.length >= limit) {
    const oldest = prev[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    memoryRateMap.set(key, prev);
    return { allowed: false, retryAfterSeconds };
  }
  prev.push(now);
  memoryRateMap.set(key, prev);
  if (memoryRateMap.size > 1000) {
    for (const [k, v] of memoryRateMap.entries()) {
      if (!v.length || v[v.length - 1] < now - windowMs) memoryRateMap.delete(k);
    }
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

module.exports = {
  VALID_PROJECT_OPTIONS,
  AVENUE_SYSTEM_PROMPT,
  sanitizeHistory,
  getAiProviderConfig,
  normalizeStructuredAiOutput,
  generateAvenueChatReply,
  checkMemoryChatRateLimit
};
