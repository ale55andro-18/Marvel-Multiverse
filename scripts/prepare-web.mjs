import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const web = path.join(root, 'www');

fs.rmSync(web, { recursive: true, force: true });
fs.mkdirSync(path.join(web, 'icons'), { recursive: true });

const files = [
  'index.html',
  'manifest.webmanifest',
  'service-worker.js'
];

for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(web, file));
}

const icons = ['icon.svg', 'icon-192.png', 'icon-512.png'];

for (const file of icons) {
  const source = path.join(root, file);
  if (fs.existsSync(source)) {
    fs.copyFileSync(source, path.join(web, 'icons', file));
  }
}

console.log('File web preparati correttamente.');
