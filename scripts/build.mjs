import { cp, mkdir } from 'node:fs/promises';

// Copy only public assets, never configuration or dependencies.
await mkdir(new URL('../dist/', import.meta.url), { recursive: true });
for (const path of ['index.html', 'src', 'assets']) {
  await cp(
    new URL(`../${path}`, import.meta.url),
    new URL(`../dist/${path}`, import.meta.url),
    { recursive: true },
  );
}
console.log('Built static storefront in dist/');
