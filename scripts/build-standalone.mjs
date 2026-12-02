import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import * as esbuild from 'esbuild';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const outHtmlPath = path.join(root, 'T90S_Teardown_Simulator.html');

// 1. Run vite build to compile Tailwind CSS cleanly
execSync('npm run build', { stdio: 'inherit', cwd: root });

const assetsDir = path.join(distDir, 'assets');
const cssFile = fs.readdirSync(assetsDir).find((f) => f.endsWith('.css'));
if (!cssFile) {
  throw new Error('Could not find compiled CSS asset in dist/assets');
}
const cssContent = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8');

// 2. Bundle entire React + Three.js + T-90S Simulator as an offline IIFE script
const result = await esbuild.build({
  entryPoints: [path.join(root, 'src/main.tsx')],
  bundle: true,
  minify: true,
  format: 'iife',
  write: false,
  target: ['es2020'],
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  loader: {
    '.css': 'empty',
  },
});

const jsContent = result.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');

const standaloneHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>T-90S Interactive 3D Teardown &amp; Learning Simulator</title>
    <meta name="description" content="Bilingual interactive 3D procedural CAD teardown and educational learning simulator for the T-90S main battle tank export configuration." />
    <style>${cssContent}</style>
  </head>
  <body>
    <div id="root"></div>
    <script>${jsContent}</script>
  </body>
</html>
`;

fs.writeFileSync(outHtmlPath, standaloneHtml, 'utf8');
const stats = fs.statSync(outHtmlPath);
console.log(`Generated ${outHtmlPath} (${(stats.size / 1024).toFixed(1)} KB)`);
