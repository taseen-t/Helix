// Build: precompile JSX -> JS, vendor production React, rewrite HTML to drop the
// in-browser Babel + dev-React CDN scripts. Output is a static site in dist/.
import * as esbuild from 'esbuild';
import { readFile, writeFile, mkdir, rm, cp, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(__dirname, 'src');
const DIST = path.join(__dirname, 'dist');
const NM = path.join(__dirname, 'node_modules');

const REACT_VERSION = '18.3.1';

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

// Pull the production UMD builds of React into dist/vendor so the site has no
// runtime CDN dependency. Prefer the installed package; fall back to unpkg.
async function vendorReact() {
  const targets = [
    ['react', 'umd/react.production.min.js', `https://unpkg.com/react@${REACT_VERSION}/umd/react.production.min.js`],
    ['react-dom', 'umd/react-dom.production.min.js', `https://unpkg.com/react-dom@${REACT_VERSION}/umd/react-dom.production.min.js`],
  ];
  for (const [pkg, sub, url] of targets) {
    const local = path.join(NM, pkg, sub);
    const dest = path.join(DIST, 'vendor', path.basename(sub));
    if (existsSync(local)) {
      await cp(local, dest);
    } else {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`Failed to fetch ${url}: ${r.status}`);
      await writeFile(dest, Buffer.from(await r.arrayBuffer()));
    }
  }
}

function rewriteHtml(html) {
  // dev React -> local production React
  html = html.replace(
    /<script\b[^>]*umd\/react\.development\.js[^>]*><\/script>/,
    '<script src="vendor/react.production.min.js"></script>'
  );
  html = html.replace(
    /<script\b[^>]*umd\/react-dom\.development\.js[^>]*><\/script>/,
    '<script src="vendor/react-dom.production.min.js"></script>'
  );
  // Babel standalone is no longer needed (JSX is precompiled at build time).
  html = html.replace(/[ \t]*<script\b[^>]*@babel\/standalone[^>]*><\/script>\r?\n?/, '');
  // text/babel module scripts -> plain classic scripts that load compiled .js
  html = html.replace(/\s+type="text\/babel"/g, '');
  html = html.replace(/(<script[^>]*\bsrc="[^"]+?)\.jsx"/g, '$1.js"');
  return html;
}

async function main() {
  await rm(DIST, { recursive: true, force: true });
  await mkdir(path.join(DIST, 'vendor'), { recursive: true });
  await vendorReact();

  let jsx = 0, html = 0, copied = 0;
  for (const file of await walk(SRC)) {
    const rel = path.relative(SRC, file);
    const ext = path.extname(file);
    const outPath = path.join(DIST, rel);
    await mkdir(path.dirname(outPath), { recursive: true });

    if (ext === '.jsx') {
      const res = await esbuild.transform(await readFile(file, 'utf8'), {
        loader: 'jsx',
        jsx: 'transform',
        jsxFactory: 'React.createElement',
        jsxFragment: 'React.Fragment',
        target: 'es2019',
        // Shrink output but never rename identifiers — files share global scope
        // (Object.assign(window, {...})) so top-level names must be preserved.
        minifyWhitespace: true,
        minifySyntax: true,
        minifyIdentifiers: false,
      });
      await writeFile(outPath.replace(/\.jsx$/, '.js'), res.code);
      jsx++;
    } else if (ext === '.html') {
      await writeFile(outPath, rewriteHtml(await readFile(file, 'utf8')));
      html++;
    } else {
      await cp(file, outPath);
      copied++;
    }
  }
  console.log(`Build complete -> ${DIST}`);
  console.log(`  ${jsx} jsx compiled, ${html} html rewritten, ${copied} assets copied`);
}

main().catch((e) => { console.error(e); process.exit(1); });
