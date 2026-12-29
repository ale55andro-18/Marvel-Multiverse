import { build } from 'esbuild';

await build({
  entryPoints: ['scripts/camera-bridge.js'],
  bundle: true,
  platform: 'browser',
  format: 'iife',
  target: ['es2020'],
  outfile: 'camera-bridge.js'
});

console.log('Componente galleria Android compilato.');
