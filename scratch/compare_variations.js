const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 8095;
const CDP_PORT = 9235;
const ROOT = path.resolve(__dirname, '..');
const ARTIFACT_DIR = 'C:\\Users\\nshra\\.gemini\\antigravity\\brain\\788afaf0-c666-4a0b-b9fa-8cea7eab1456';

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
  const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const userDataDir = path.join(__dirname, 'temp_edge_loc_compare');
  if (fs.existsSync(userDataDir)) {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }

  const edgeProcess = spawn(edgeExe, [
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--headless=new',
    '--disable-gpu',
    `http://localhost:${PORT}/projects.html`
  ]);

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  await sleep(2000);

  async function getWsUrl() {
    for (let i = 0; i < 10; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json`);
        const list = await res.json();
        if (list.length > 0 && list[0].webSocketDebuggerUrl) {
          return list[0].webSocketDebuggerUrl;
        }
      } catch (e) {
        await sleep(500);
      }
    }
    throw new Error('Could not get WS URL');
  }

  const wsUrl = await getWsUrl();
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

  await new Promise(resolve => ws.onopen = resolve);

  function send(method, params = {}) {
    return new Promise(resolve => {
      const id = msgId++;
      callbacks.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await send('Page.enable');
  await send('DOM.enable');

  await send('Emulation.setDeviceMetricsOverride', {
    width: 1400,
    height: 900,
    deviceScaleFactor: 1.5,
    mobile: false
  });

  await sleep(1000);

  // Set different styling on the 4 cards so we can compare them side by side on ONE screen!
  // Card 0 (Aura): Full-width plaque with centered 10x13 icon, min-height 28px
  // Card 1 (Bliss): Full-width plaque with original 9x12 icon, min-height 28px
  // Card 2 (Flora): Compact centered pill badge (width: 48px, height: 28px)
  // Card 3 (Commercial): Icon alone without plaque box (transparent background & border)
  await send('Runtime.evaluate', {
    expression: `(() => {
      const cards = document.querySelectorAll('.delivered-card');
      const pinSvg = "url(\\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23162a1e'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'/%3E%3C/svg%3E\\")";

      // Card 0 (Aura): Full-width plaque, 10x13 icon
      const loc0 = cards[0].querySelector('.delivered-loc');
      loc0.innerHTML = '<span class="pin-a1"></span>';
      loc0.style.cssText = 'padding: 6px 12px !important; min-height: 28px !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; justify-content: center !important; margin: auto 0 13px 0 !important; background: #f2ede4 !important; border: 1px solid rgba(197, 168, 128, 0.45) !important; border-radius: 2px !important; width: 100% !important;';
      const pin0 = loc0.querySelector('.pin-a1');
      pin0.style.cssText = 'display: inline-block; width: 10px; height: 13px; background-image: ' + pinSvg + '; background-size: contain; background-repeat: no-repeat; background-position: center;';

      // Card 1 (Bliss): Full-width plaque, original 9x12 icon
      const loc1 = cards[1].querySelector('.delivered-loc');
      loc1.innerHTML = '<span class="pin-a2"></span>';
      loc1.style.cssText = 'padding: 6px 12px !important; min-height: 28px !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; justify-content: center !important; margin: auto 0 13px 0 !important; background: #f2ede4 !important; border: 1px solid rgba(197, 168, 128, 0.45) !important; border-radius: 2px !important; width: 100% !important;';
      const pin1 = loc1.querySelector('.pin-a2');
      pin1.style.cssText = 'display: inline-block; width: 9px; height: 12px; background-image: ' + pinSvg + '; background-size: contain; background-repeat: no-repeat; background-position: center;';

      // Card 2 (Flora): Compact badge/pill (46px x 26px)
      const loc2 = cards[2].querySelector('.delivered-loc');
      loc2.innerHTML = '<span class="pin-b"></span>';
      loc2.style.cssText = 'padding: 0 !important; width: 44px !important; height: 26px !important; min-height: 26px !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; justify-content: center !important; margin: auto auto 13px auto !important; background: #f2ede4 !important; border: 1px solid rgba(197, 168, 128, 0.45) !important; border-radius: 2px !important;';
      const pin2 = loc2.querySelector('.pin-b');
      pin2.style.cssText = 'display: inline-block; width: 10px; height: 13px; background-image: ' + pinSvg + '; background-size: contain; background-repeat: no-repeat; background-position: center;';

      // Card 3 (Commercial): Icon alone (no box)
      const loc3 = cards[3].querySelector('.delivered-loc');
      loc3.innerHTML = '<span class="pin-c"></span>';
      loc3.style.cssText = 'background: transparent !important; border: none !important; padding: 0 !important; width: auto !important; height: 26px !important; margin: auto auto 13px auto !important; display: flex !important; align-items: center !important; justify-content: center !important;';
      const pin3 = loc3.querySelector('.pin-c');
      pin3.style.cssText = 'display: inline-block; width: 11px; height: 14px; background-image: ' + pinSvg + '; background-size: contain; background-repeat: no-repeat; background-position: center;';
    })()`
  });

  await sleep(600);

  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'compare_all_variations.png'), Buffer.from(data, 'base64'));
  console.log('Saved compare_all_variations.png');

  ws.close();
  edgeProcess.kill();
  server.close();
  process.exit(0);
});
