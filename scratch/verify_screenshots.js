const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 8110;
const CDP_PORT = 9260;
const ROOT = path.resolve(__dirname, '..');
const ARTIFACT_DIR = 'C:\\Users\\nshra\\.gemini\\antigravity\\brain\\91d11d5e-6aac-468e-a0c2-db4b9e6a18f9';

const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let decoded = decodeURIComponent(req.url.split('?')[0]);
  if (decoded === '/') decoded = '/projects.html';
  const filePath = path.join(ROOT, decoded.replace(/^\/+/, ''));

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.statusCode = 404;
    res.end('Not found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, async () => {
  console.log(`Server listening on http://localhost:${PORT}`);

  const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const userDataDir = path.join(__dirname, 'temp_edge_' + Date.now());

  const edgeProcess = spawn(edgeExe, [
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    'about:blank'
  ]);

  const sendCDP = (ws, method, params = {}, id = 1) => {
    return new Promise((resolve, reject) => {
      const onMsg = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id === id) {
          ws.removeEventListener('message', onMsg);
          if (msg.error) reject(msg.error);
          else resolve(msg.result);
        }
      };
      ws.addEventListener('message', onMsg);
      ws.send(JSON.stringify({ id, method, params }));
    });
  };

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  try {
    let version = null;
    for (let i = 0; i < 30; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
        const json = await res.json();
        if (json && json.length > 0) {
          version = json[0];
          break;
        }
      } catch (e) {}
      await sleep(200);
    }

    if (!version) throw new Error('Could not connect to Edge DevTools');

    const ws = new WebSocket(version.webSocketDebuggerUrl);

    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    let msgId = 1;
    await sendCDP(ws, 'Page.enable', {}, msgId++);
    await sendCDP(ws, 'DOM.enable', {}, msgId++);

    // 1. Desktop View (1440x900)
    await sendCDP(ws, 'Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2,
      mobile: false
    }, msgId++);

    await sendCDP(ws, 'Page.navigate', { url: `http://localhost:${PORT}/projects.html` }, msgId++);
    await sleep(2500);

    // Screenshot Desktop Cards
    const desktopCards = await sendCDP(ws, 'Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 550, width: 1440, height: 750, scale: 1 }
    }, msgId++);
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'desktop_project_cards.png'), Buffer.from(desktopCards.data, 'base64'));
    console.log('Saved desktop_project_cards.png');

    // 2. Mobile View (390x844 iPhone 12/13/14)
    await sendCDP(ws, 'Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    }, msgId++);

    await sleep(1000);

    const mobileCards = await sendCDP(ws, 'Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 500, width: 390, height: 750, scale: 1 }
    }, msgId++);
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'mobile_project_cards.png'), Buffer.from(mobileCards.data, 'base64'));
    console.log('Saved mobile_project_cards.png');

    ws.close();
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    edgeProcess.kill();
    server.close();
    if (fs.existsSync(userDataDir)) {
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (e) {}
    }
    process.exit(0);
  }
});
