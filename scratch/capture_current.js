const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 8120;
const CDP_PORT = 9270;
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
    '--no-first-run',
    '--no-default-browser-check',
    '--headless=new',
    '--disable-gpu',
    `http://localhost:${PORT}/projects.html`
  ]);

  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(2500);

  async function getWebSocketDebuggerUrl() {
    return new Promise((resolve, reject) => {
      http.get(`http://127.0.0.1:${CDP_PORT}/json`, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          try {
            const list = JSON.parse(body);
            const page = list.find(item => item.type === 'page');
            if (page && page.webSocketDebuggerUrl) {
              resolve(page.webSocketDebuggerUrl);
            } else {
              reject(new Error('No page debug URL found'));
            }
          } catch (e) {
            reject(e);
          }
        });
      }).on('error', reject);
    });
  }

  let wsUrl;
  for (let i = 0; i < 15; i++) {
    try {
      wsUrl = await getWebSocketDebuggerUrl();
      if (wsUrl) break;
    } catch (e) {
      await wait(500);
    }
  }

  if (!wsUrl) {
    console.error('Could not get wsUrl');
    edgeProcess.kill();
    server.close();
    process.exit(1);
  }

  const ws = new WebSocket(wsUrl);

  let msgId = 1;
  const callbacks = new Map();
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (callbacks.has(msg.id)) {
      callbacks.get(msg.id)(msg.result);
      callbacks.delete(msg.id);
    }
  };

  await new Promise(resolve => {
    ws.onopen = resolve;
  });

  function sendCommand(method, params = {}) {
    return new Promise(resolve => {
      const id = msgId++;
      callbacks.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await sendCommand('Page.enable');
  await sendCommand('DOM.enable');

  // 1. Desktop View 1400x900
  await sendCommand('Emulation.setDeviceMetricsOverride', {
    width: 1400,
    height: 900,
    deviceScaleFactor: 2,
    mobile: false
  });
  await wait(1500);

  const { data: deskData } = await sendCommand('Page.captureScreenshot', {
    format: 'png',
    clip: { x: 0, y: 550, width: 1400, height: 750, scale: 1 }
  });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'current_desktop_cards.png'), Buffer.from(deskData, 'base64'));
  console.log('Saved current_desktop_cards.png');

  // 2. Mobile View 390x844
  await sendCommand('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await wait(1000);

  const { data: mobData } = await sendCommand('Page.captureScreenshot', {
    format: 'png',
    clip: { x: 0, y: 500, width: 390, height: 750, scale: 1 }
  });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'current_mobile_cards.png'), Buffer.from(mobData, 'base64'));
  console.log('Saved current_mobile_cards.png');

  ws.close();
  edgeProcess.kill();
  server.close();
  try {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  } catch (e) {}
  console.log('All screenshots captured successfully');
  process.exit(0);
});
