import { build } from 'esbuild';
import { cp, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await cp('public', 'dist/public', { recursive: true });
const common = { bundle: true, jsx: 'automatic', minify: true, define: { 'process.env.NODE_ENV': '"production"' } };
await build({ ...common, entryPoints: ['client/main.jsx'], outfile: 'dist/public/app.js' });
await build({ ...common, entryPoints: ['client/style.css'], outfile: 'dist/public/style.css' });
await build({ ...common, entryPoints: ['client/ssr.jsx'], outfile: 'dist/ssr.js', platform: 'node', format: 'esm',
  banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" } });
console.log('Build done');
