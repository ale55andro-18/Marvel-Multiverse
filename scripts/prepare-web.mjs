import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const web = path.join(root, 'www');

fs.rmSync(web, { recursive: true, force: true });
fs.mkdirSync(path.join(web, 'icons'), { recursive: true });

for (const file of [
  'index.html',
  'manifest.webmanifest',
  'service-worker.js'
]) {
  fs.copyFileSync(path.join(root, file), path.join(web, file));
}

const cameraBridge = path.join(root, 'camera-bridge.js');
if (fs.existsSync(cameraBridge)) {
  fs.copyFileSync(cameraBridge, path.join(web, 'camera-bridge.js'));
}

for (const file of ['icon.svg', 'icon-192.png', 'icon-512.png']) {
  const source = path.join(root, file);

  if (fs.existsSync(source)) {
    fs.copyFileSync(source, path.join(web, file));
    fs.copyFileSync(source, path.join(web, 'icons', file));
  }
}

console.log('File web preparati correttamente.');
