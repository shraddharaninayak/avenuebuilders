const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 8094;
const CDP_PORT = 9234;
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
  console.log(`Server listening on http://localhost:${PORT}`);

  const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const userDataDir = path.join(__dirname, 'temp_edge_loc_test');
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

  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(2500);

  async function getWebSocketDebuggerUrl() {
    return new Promise((resolve, reject) => {
      http.get(`http://127.0.0.1:${CDP_PORT}/json`, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          const list = JSON.parse(body);
          const page = list.find(item => item.type === 'page');
          if (page && page.webSocketDebuggerUrl) {
            resolve(page.webSocketDebuggerUrl);
          } else {
            reject(new Error('No page debug URL found'));
          }
        });
      }).on('error', reject);
    });
  }

  let wsUrl;
  for (let i = 0; i < 10; i++) {
    try {
      wsUrl = await getWebSocketDebuggerUrl();
      if (wsUrl) break;
    } catch (e) {
      await wait(500);
    }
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

  // Set viewport to desktop 1400x900
  await sendCommand('Emulation.setDeviceMetricsOverride', {
    width: 1400,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  await wait(1000);

  // Capture original cards first
  const { data: baseData } = await sendCommand('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'loc_original_desktop.png'), Buffer.from(baseData, 'base64'));
  console.log('Saved loc_original_desktop.png');

  // Now test Variation A: Keep full-width box, center icon inside it
  await sendCommand('Runtime.evaluate', {
    expression: `(() => {
      document.querySelectorAll('.delivered-loc').forEach(el => {
        el.innerHTML = '<span class="delivered-loc-pin" aria-label="Location"></span>';
      });
      const style = document.createElement('style');
      style.id = 'test-style-a';
      style.textContent = \`
        .projects-page .delivered-loc {
          padding: 7px 12px !important;
          min-height: 28px !important;
          box-sizing: border-box !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .projects-page .delivered-loc .delivered-loc-pin {
          display: inline-block !important;
          width: 11px !important;
          height: 14px !important;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23162a1e'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'/%3E%3C/svg%3E") !important;
          background-size: contain !important;
          background-repeat: no-repeat !important;
          background-position: center !important;
        }
      \`;
      document.head.appendChild(style);
    })()`
  });
  await wait(500);

  const { data: dataA } = await sendCommand('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'loc_var_a_fullwidth_box.png'), Buffer.from(dataA, 'base64'));
  console.log('Saved loc_var_a_fullwidth_box.png');

  // Now test Variation B: Compact pill / badge box centered
  await sendCommand('Runtime.evaluate', {
    expression: `(() => {
      document.getElementById('test-style-a').remove();
      const style = document.createElement('style');
      style.id = 'test-style-b';
      style.textContent = \`
        .projects-page .delivered-loc {
          width: 32px !important;
          height: 28px !important;
          min-height: 28px !important;
          padding: 0 !important;
          margin: auto auto 13px auto !important;
          border-radius: 4px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .projects-page .delivered-loc .delivered-loc-pin {
          display: inline-block !important;
          width: 11px !important;
          height: 14px !important;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23162a1e'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'/%3E%3C/svg%3E") !important;
          background-size: contain !important;
          background-repeat: no-repeat !important;
          background-position: center !important;
        }
      \`;
      document.head.appendChild(style);
    })()`
  });
  await wait(500);

  const { data: dataB } = await sendCommand('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'loc_var_b_compact_pill.png'), Buffer.from(dataB, 'base64'));
  console.log('Saved loc_var_b_compact_pill.png');

  // Now test Variation C: No box (just icon alone centered with clean spacing)
  await sendCommand('Runtime.evaluate', {
    expression: `(() => {
      document.getElementById('test-style-b').remove();
      const style = document.createElement('style');
      style.id = 'test-style-c';
      style.textContent = \`
        .projects-page .delivered-loc {
          background: transparent !important;
          border: none !important;
          padding: 0 !important;
          width: auto !important;
          height: auto !important;
          margin: auto auto 14px auto !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .projects-page .delivered-loc .delivered-loc-pin {
          display: inline-block !important;
          width: 12px !important;
          height: 15px !important;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23162a1e'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'/%3E%3C/svg%3E") !important;
          background-size: contain !important;
          background-repeat: no-repeat !important;
          background-position: center !important;
        }
      \`;
      document.head.appendChild(style);
    })()`
  });
  await wait(500);

  const { data: dataC } = await sendCommand('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'loc_var_c_icon_alone.png'), Buffer.from(dataC, 'base64'));
  console.log('Saved loc_var_c_icon_alone.png');

  ws.close();
  edgeProcess.kill();
  server.close();
  console.log('Done test');
  process.exit(0);
});
