import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { products } from '../src/products.js';

const root = new URL('../', import.meta.url);
test('build includes page, scripts, styles and artwork, with no external resources', async () => {
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: root });
  const html = await readFile(new URL('dist/index.html', root), 'utf8');
  for (const path of [
    'src/styles.css',
    'src/app.js',
    'src/products.js',
    'src/store.js',
    'assets/star.svg',
    'assets/toys.svg',
  ])
    await access(new URL(`dist/${path}`, root));
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const path = match[1].split('#')[0];
    if (path) {
      assert.ok(!/^https?:/.test(path));
      await access(new URL(`dist/${path}`, root));
    }
  }
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<meta name="viewport"/);
});
test('every product has local SVG artwork; category controls match catalog', async () => {
  const svg = await readFile(new URL('assets/toys.svg', root), 'utf8');
  const html = await readFile(new URL('index.html', root), 'utf8');
  for (const product of products) {
    assert.ok(svg.includes(`id="${product.id}"`));
    assert.ok(html.includes(`data-category="${product.category}"`));
  }
  assert.match(html, /data-category="All" aria-pressed="true"/);
  assert.match(html, /<dialog id="bag-dialog" aria-labelledby="bag-title">/);
  assert.match(html, /id="cart-status" role="status"/);
  assert.match(html, /No\s+purchases\s+or\s+payments/);
});
test('responsive, keyboard focus and reduced-motion styles are included', async () => {
  const css = await readFile(new URL('src/styles.css', root), 'utf8');
  assert.match(css, /max-width:\s*700px/);
  assert.match(css, /focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});
