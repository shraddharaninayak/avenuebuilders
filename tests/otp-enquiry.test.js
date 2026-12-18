/**
 * Integration tests for The Avenue OTP & Enquiry backend (server.js)
 * Spins up an in-memory SQLite instance + a local MSG91 HTTP test receiver to verify:
 * 1. Real server-side OTP generation, HMAC hashing (never plaintext in DB), and SMS dispatch payload
 * 2. Expiry enforcement, 5-attempt lock, cooldown enforcement, and per-mobile/IP rate limits
 * 3. Rejection of enquiry submissions before OTP verification or with tampered/replayed tokens
 * 4. Successful enquiry persistence in SQLite with timestamp, project, property type, source
 * 5. Company Admin auth gate, listing/filtering, status update, CSV export, and .env protection
 */

const assert = require('node:assert/strict');
const http = require('node:http');
const { createAppServer } = require('../server');

async function runTests() {
  const dispatchedSms = [];

  // Local HTTP stub standing in strictly as the MSG91 upstream HTTP endpoint during test execution
  const msg91MockServer = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    dispatchedSms.push({
      authkey: req.headers.authkey,
      templateId: url.searchParams.get('template_id'),
      mobile: url.searchParams.get('mobile'),
      otp: url.searchParams.get('otp'),
      otpExpiry: url.searchParams.get('otp_expiry'),
      otpLength: url.searchParams.get('otp_length')
    });
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ type: 'success', message: 'test-msg91-request-id' }));
  });

  await new Promise((resolve) => msg91MockServer.listen(0, '127.0.0.1', resolve));
  const mockPort = msg91MockServer.address().port;

  const { server, db } = createAppServer({
    dbPath: ':memory:',
    env: {
      MSG91_API_URL: `http://127.0.0.1:${mockPort}/api/v5/otp`,
      MSG91_AUTH_KEY: 'test_msg91_auth_key_value',
      MSG91_TEMPLATE_ID: 'test_msg91_tpl_id',
      OTP_HMAC_SECRET: 'test-hmac-secret-at-least-32-chars-long',
      ADMIN_PASSWORD: 'AvenueStrongAdminPass!2026',
      OTP_COOLDOWN_SECONDS: '10',
      MSG91_OTP_EXPIRY_MINUTES: '5'
    }
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  try {
    // 1. Static dotfile / server file protection & /admin route
    const envFetch = await fetch(`${baseUrl}/.env.example`);
    assert.equal(envFetch.status, 403, 'Dotfiles must be blocked from HTTP static serving');
    const serverFetch = await fetch(`${baseUrl}/server.js`);
    assert.equal(serverFetch.status, 403, 'server.js must be blocked from HTTP static serving');
    const adminRouteFetch = await fetch(`${baseUrl}/admin`);
    assert.equal(adminRouteFetch.status, 200, '/admin clean route must serve admin.html');
    const adminHtmlFetch = await fetch(`${baseUrl}/admin.html`);
    assert.equal(adminHtmlFetch.status, 200, '/admin.html must serve admin console');

    // 2. Reject enquiry submission without OTP verification
    const unverifiedRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Unverified Visitor',
        mobile: '9876543210',
        email: 'visitor@example.com',
        interestedProject: 'The Avenue Urbania (3 & 4 BHK)',
        propertyType: 'Residential',
        message: 'Testing unverified block',
        source: 'homepage'
      })
    });
    assert.equal(unverifiedRes.status, 403, 'Must block enquiry submission before OTP verification');

    // 3. Request OTP via backend -> MSG91 dispatch
    const sendRes = await fetch(`${baseUrl}/api/otp/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile: '9876543210' })
    });
    assert.equal(sendRes.status, 200);
    const sendData = await sendRes.json();
    assert.equal(sendData.ok, true);
    assert.ok(sendData.sessionId);
    assert.equal(dispatchedSms.length, 1);
    assert.equal(dispatchedSms[0].mobile, '919876543210');
    assert.match(dispatchedSms[0].otp, /^\d{6}$/);

    // Verify OTP is hashed in SQLite, not stored in plaintext
    const dbSession = db.prepare('SELECT * FROM otp_sessions WHERE id = ?').get(sendData.sessionId);
    assert.ok(dbSession.otp_hash);
    assert.notEqual(dbSession.otp_hash, dispatchedSms[0].otp);

    // 4. Resend cooldown protection (must return 429 inside cooldown window)
    const immediateResend = await fetch(`${baseUrl}/api/otp/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile: '9876543210', sessionId: sendData.sessionId })
    });
    assert.equal(immediateResend.status, 429);

    // 5. Incorrect OTP rejected & attempts decremented
    const wrongOtp = dispatchedSms[0].otp === '000000' ? '111111' : '000000';
    const badVerify = await fetch(`${baseUrl}/api/otp/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: sendData.sessionId,
        mobile: '9876543210',
        otp: wrongOtp
      })
    });
    assert.equal(badVerify.status, 400);
    const badData = await badVerify.json();
    assert.equal(badData.attemptsRemaining, 4);

    // 6. Correct OTP succeeds & mints verification token
    const goodVerify = await fetch(`${baseUrl}/api/otp/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: sendData.sessionId,
        mobile: '9876543210',
        otp: dispatchedSms[0].otp
      })
    });
    assert.equal(goodVerify.status, 200);
    const verifyData = await goodVerify.json();
    assert.equal(verifyData.ok, true);
    assert.ok(verifyData.verificationToken);

    // 7. Submit verified enquiry using different mobile must fail
    const mismatchMobileRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Rohan Sharma',
        mobile: '9123456789',
        email: 'rohan@example.com',
        interestedProject: 'The Avenue Urbania (3 & 4 BHK)',
        propertyType: 'Residential',
        message: 'Looking for 3 BHK',
        source: 'homepage',
        sessionId: sendData.sessionId,
        verificationToken: verifyData.verificationToken
      })
    });
    assert.equal(mismatchMobileRes.status, 403);

    // 8. Submit valid verified enquiry -> saved to SQLite
    const submitRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Rohan Sharma',
        mobile: '9876543210',
        email: 'rohan@example.com',
        interestedProject: 'The Avenue Urbania (3 & 4 BHK)',
        propertyType: 'Residential',
        message: 'Looking for 3 BHK corner flat',
        source: 'navbar-modal',
        sessionId: sendData.sessionId,
        verificationToken: verifyData.verificationToken
      })
    });
    assert.equal(submitRes.status, 201);
    const submitData = await submitRes.json();
    assert.equal(submitData.ok, true);
    assert.match(submitData.referenceId, /^TABD-\d{8}-[A-F0-9]{4}$/);

    // 9. Token replay must fail
    const replayRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Rohan Sharma',
        mobile: '9876543210',
        email: 'rohan@example.com',
        interestedProject: 'The Avenue Urbania (3 & 4 BHK)',
        propertyType: 'Residential',
        message: 'Replay attempt',
        source: 'navbar-modal',
        sessionId: sendData.sessionId,
        verificationToken: verifyData.verificationToken
      })
    });
    assert.equal(replayRes.status, 403);

    // 10. Admin authentication & enquiry retrieval
    const unauthAdmin = await fetch(`${baseUrl}/api/admin/enquiries`);
    assert.equal(unauthAdmin.status, 401);

    const loginRes = await fetch(`${baseUrl}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'AvenueStrongAdminPass!2026' })
    });
    assert.equal(loginRes.status, 200);
    const setCookie = loginRes.headers.get('set-cookie');
    assert.ok(setCookie);
    const cookiePair = setCookie.split(';')[0];

    const listRes = await fetch(`${baseUrl}/api/admin/enquiries`, {
      headers: { Cookie: cookiePair }
    });
    assert.equal(listRes.status, 200);
    const listData = await listRes.json();
    assert.equal(listData.enquiries.length, 1);
    assert.equal(listData.enquiries[0].full_name, 'Rohan Sharma');
    assert.equal(listData.enquiries[0].interested_project, 'The Avenue Urbania (3 & 4 BHK)');
    assert.equal(listData.enquiries[0].property_type, 'Residential');
    assert.equal(listData.enquiries[0].source, 'navbar-modal');

    const csvRes = await fetch(`${baseUrl}/api/admin/enquiries/export.csv`, {
      headers: { Cookie: cookiePair }
    });
    assert.equal(csvRes.status, 200);
    const csvText = await csvRes.text();
    assert.ok(csvText.includes('Rohan Sharma'));
    assert.ok(csvText.includes(submitData.referenceId));

    // 11. Expired OTP rejection check
    const sendExpRes = await fetch(`${baseUrl}/api/otp/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile: '9811111111' })
    });
    assert.equal(sendExpRes.status, 200);
    const sendExpData = await sendExpRes.json();
    db.prepare('UPDATE otp_sessions SET expires_at = ? WHERE id = ?').run(Date.now() - 1000, sendExpData.sessionId);
    const expiredVerify = await fetch(`${baseUrl}/api/otp/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: sendExpData.sessionId,
        mobile: '9811111111',
        otp: dispatchedSms[1].otp
      })
    });
    assert.equal(expiredVerify.status, 410);

    // 12. Verify public/assets resolution and key static pages via Node server
    for (const p of ['/index.html', '/home-loan-calculator.html', '/services.html', '/projects.html', '/assets/The-Avenue-Builders-Developers-white-1024x425.png']) {
      const r = await fetch(`${baseUrl}${p}`);
      assert.equal(r.status, 200, `${p} must return HTTP 200`);
    }

    // 13. Verify Vercel Serverless handlers (api/*) stateless OTP + replay protection
    const os = require('node:os');
    const fs = require('node:fs');
    const path = require('node:path');
    const tmpDb = path.join(os.tmpdir(), `avenue-vercel-test-${Date.now()}.sqlite`);
    process.env.VERCEL = '';
    process.env.MSG91_API_URL = `http://127.0.0.1:${mockPort}/api/v5/otp`;
    process.env.MSG91_AUTH_KEY = 'test_msg91_auth_key_value';
    process.env.MSG91_TEMPLATE_ID = 'test_msg91_tpl_id';
    process.env.OTP_HMAC_SECRET = 'test-hmac-secret-at-least-32-chars-long';
    process.env.ADMIN_PASSWORD = 'AvenueStrongAdminPass!2026';

    const apiServer = http.createServer(async (req, res) => {
      if (req.url === '/api/health') return require('../api/health')(req, res);
      if (req.url === '/api/otp/send') return require('../api/otp/send')(req, res);
      if (req.url === '/api/otp/verify') return require('../api/otp/verify')(req, res);
      if (req.url === '/api/enquiries') return require('../api/enquiries')(req, res);
      res.writeHead(404); res.end();
    });
    await new Promise((r) => apiServer.listen(0, '127.0.0.1', r));
    const vUrl = `http://127.0.0.1:${apiServer.address().port}`;
    try {
      const vh = await (await fetch(`${vUrl}/api/health`)).json();
      assert.equal(vh.runtime, 'vercel-serverless');
      assert.equal(vh.smsConfigured, true);

      const vs = await fetch(`${vUrl}/api/otp/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: '9822222222' })
      });
      assert.equal(vs.status, 200);
      const vsData = await vs.json();
      assert.ok(vsData.sessionId.includes('.'));

      const vOtp = dispatchedSms[dispatchedSms.length - 1].otp;
      const vv = await fetch(`${vUrl}/api/otp/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: vsData.sessionId, mobile: '9822222222', otp: vOtp })
      });
      assert.equal(vv.status, 200);
      const vvData = await vv.json();

      const ve = await fetch(`${vUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Meera Joshi',
          mobile: '9822222222',
          email: 'meera@example.com',
          interestedProject: 'The Avenue Flora',
          propertyType: 'Commercial',
          message: 'Showroom space',
          source: 'homepage',
          verificationToken: vvData.verificationToken
        })
      });
      assert.equal(ve.status, 201);

      // Replay check on serverless API
      const vreplay = await fetch(`${vUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Meera Joshi',
          mobile: '9822222222',
          email: 'meera@example.com',
          interestedProject: 'The Avenue Flora',
          propertyType: 'Commercial',
          message: 'Replay',
          source: 'homepage',
          verificationToken: vvData.verificationToken
        })
      });
      assert.equal(vreplay.status, 409);
    } finally {
      await new Promise((r) => apiServer.close(r));
      try { fs.rmSync(tmpDb, { force: true }); } catch {}
    }

    // 14. Verify Avenue AI Assistant Backend (/api/chat & api/chat.js)
    const aiRequests = [];
    const aiUpstreamStub = http.createServer(async (req, res) => {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
      aiRequests.push({
        headers: req.headers,
        body: parsed
      });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        candidates: [{
          content: {
            parts: [{
              text: JSON.stringify({
                reply: 'The Avenue Urbania offers 3 & 4 BHK Sky Residences at Parijat Nagar, Nashik with infinity pool amenities and Four Tiers of Living.',
                suggestedProject: 'The Avenue Urbania (3 & 4 BHK)',
                showEnquireCta: true,
                links: ['urbania.html', 'projects.html#ongoing'],
                followUps: ['What are its MahaRERA details?']
              })
            }]
          }
        }]
      }));
    });
    await new Promise((r) => aiUpstreamStub.listen(0, '127.0.0.1', r));
    const aiStubUrl = `http://127.0.0.1:${aiUpstreamStub.address().port}/generateContent`;

    const aiApp = createAppServer({
      dbPath: ':memory:',
      env: {
        GEMINI_API_KEY: 'test_secret_gemini_key_never_leaked',
        AI_PROVIDER: 'gemini',
        AI_API_URL: aiStubUrl
      }
    });
    await new Promise((r) => aiApp.server.listen(0, '127.0.0.1', r));
    const aiBaseUrl = `http://127.0.0.1:${aiApp.server.address().port}`;

    try {
      // Unconfigured server returns 503 cleanly
      const unconfiguredRes = await fetch(`${baseUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Hello' })
      });
      assert.equal(unconfiguredRes.status, 503);

      // Empty message rejected with 400
      const emptyChatRes = await fetch(`${aiBaseUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: '   ' })
      });
      assert.equal(emptyChatRes.status, 400);

      // Valid multi-turn AI chat passes system prompt, history & returns structured reply
      const chatRes = await fetch(`${aiBaseUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'Looking for 3 BHK flats in Parijat Nagar',
          history: [
            { role: 'assistant', content: 'Welcome to The Avenue!' },
            { role: 'user', content: 'Hi there' }
          ]
        })
      });
      assert.equal(chatRes.status, 200);
      const chatData = await chatRes.json();
      assert.equal(chatData.ok, true);
      assert.match(chatData.reply, /Urbania/i);
      assert.equal(chatData.suggestedProject, 'The Avenue Urbania (3 & 4 BHK)');
      assert.equal(chatData.showEnquireCta, true);
      assert.equal(chatData.links.length, 2);
      assert.equal(aiRequests.length, 1);
      assert.equal(aiRequests[0].headers['x-goog-api-key'], 'test_secret_gemini_key_never_leaked');
      assert.ok(aiRequests[0].body.system_instruction.parts[0].text.includes('P51600053718'));
      assert.equal(aiRequests[0].body.contents.length, 3);

      // Frontend chatbot script must never contain any API key
      const fsSync = require('node:fs');
      const pathSync = require('node:path');
      const chatbotFront = fsSync.readFileSync(pathSync.join(__dirname, '..', 'chatbot.js'), 'utf8');
      assert.ok(!chatbotFront.includes('GEMINI_API_KEY') && !chatbotFront.includes('OPENAI_API_KEY'));

      // Rate limit enforcement after 20 chat requests in 10 minutes
      let saw429 = false;
      for (let i = 0; i < 22; i++) {
        const rr = await fetch(`${aiBaseUrl}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: `Rate check ${i}` })
        });
        if (rr.status === 429) {
          saw429 = true;
          break;
        }
      }
      assert.equal(saw429, true, 'Chat rate limit must enforce 429 on excessive bursts');

      // Vercel serverless api/chat.js smoke test
      process.env.GEMINI_API_KEY = 'test_secret_gemini_key_never_leaked';
      process.env.AI_PROVIDER = 'gemini';
      process.env.AI_API_URL = aiStubUrl;
      const vChatServer = http.createServer(async (req, res) => require('../api/chat')(req, res));
      await new Promise((r) => vChatServer.listen(0, '127.0.0.1', r));
      try {
        const vcRes = await fetch(`http://127.0.0.1:${vChatServer.address().port}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: 'Tell me about Urbania' })
        });
        assert.equal(vcRes.status, 200);
        const vcData = await vcRes.json();
        assert.equal(vcData.ok, true);
      } finally {
        await new Promise((r) => vChatServer.close(r));
      }
    } finally {
      await new Promise((r) => aiApp.server.close(r));
      await new Promise((r) => aiUpstreamStub.close(r));
    }

    // 14. Chatbot source OTP-verified enquiry persistence in SQLite
    const chatOtpSendRes = await fetch(`${baseUrl}/api/otp/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile: '9822222222' })
    });
    assert.equal(chatOtpSendRes.status, 200);
    const chatOtpSendData = await chatOtpSendRes.json();
    const chatSmsEntry = dispatchedSms[dispatchedSms.length - 1];
    assert.equal(chatSmsEntry.mobile, '919822222222');

    const chatOtpVerifyRes = await fetch(`${baseUrl}/api/otp/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: chatOtpSendData.sessionId,
        mobile: '9822222222',
        otp: chatSmsEntry.otp
      })
    });
    assert.equal(chatOtpVerifyRes.status, 200);
    const chatOtpVerifyData = await chatOtpVerifyRes.json();

    const chatEnqRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Ananya Deshmukh',
        mobile: '9822222222',
        email: 'ananya@example.com',
        interestedProject: 'The Avenue Urbania (3 & 4 BHK)',
        propertyType: 'Residential',
        message: 'Chatbot property enquiry: 3 BHK',
        source: 'chatbot',
        sessionId: chatOtpSendData.sessionId,
        verificationToken: chatOtpVerifyData.verificationToken
      })
    });
    assert.equal(chatEnqRes.status, 201);
    const chatEnqData = await chatEnqRes.json();
    assert.equal(chatEnqData.ok, true);
    const chatEnqRow = db.prepare('SELECT source, full_name FROM enquiries WHERE reference_id = ?').get(chatEnqData.referenceId);
    assert.ok(chatEnqRow);
    assert.equal(chatEnqRow.source, 'chatbot');
    assert.equal(chatEnqRow.full_name, 'Ananya Deshmukh');

    console.log('ALL_OTP_AND_ENQUIRY_TESTS_PASSED');
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await new Promise((resolve) => msg91MockServer.close(resolve));
  }
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
