/**
 * Build script for Vercel & production static output (dist/)
 * Bundles our latest multi-page HTML/CSS/JS site alongside public assets/images/references.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const ROOT_HTML_FILES = [
  'index.html',
  'about.html',
  'projects.html',
  'services.html',
  'portfolio.html',
  'contact.html',
  'home-loan-calculator.html',
  'admin.html',
  'aaryana.html',
  'aura.html',
  'bliss.html',
  'classico.html',
  'commercial.html',
  'flora.html',
  'milestone.html',
  'urbania.html',
  'viraj.html'
];

const ROOT_STATIC_FILES = ['styles.css', 'script.js', 'chatbot.js'];

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return 0;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    let count = 0;
    for (const entry of fs.readdirSync(src)) {
      count += copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
    return count;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  return 1;
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

let copiedFiles = 0;

for (const file of [...ROOT_HTML_FILES, ...ROOT_STATIC_FILES]) {
  const srcPath = path.join(ROOT, file);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing required site file: ${file}`);
  }
  fs.copyFileSync(srcPath, path.join(DIST, file));
  copiedFiles += 1;
}

copiedFiles += copyRecursive(path.join(ROOT, 'pages'), path.join(DIST, 'pages'));

for (const dirName of ['assets', 'images', 'references']) {
  const publicDir = path.join(ROOT, 'public', dirName);
  const rootDir = path.join(ROOT, dirName);
  const sourceDir = fs.existsSync(publicDir) ? publicDir : rootDir;
  copiedFiles += copyRecursive(sourceDir, path.join(DIST, dirName));
}

const publicFavicon = path.join(ROOT, 'public', 'favicon.ico');
const rootFavicon = path.join(ROOT, 'favicon.ico');
if (fs.existsSync(publicFavicon)) {
  fs.copyFileSync(publicFavicon, path.join(DIST, 'favicon.ico'));
  copiedFiles += 1;
} else if (fs.existsSync(rootFavicon)) {
  fs.copyFileSync(rootFavicon, path.join(DIST, 'favicon.ico'));
  copiedFiles += 1;
}

console.log(`Built dist/ cleanly with ${copiedFiles} files.`);
