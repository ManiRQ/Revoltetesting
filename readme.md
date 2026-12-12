# Little Wonder

A responsive sample toy-store webpage built with semantic HTML, CSS, and native JavaScript modules. Includes eight fictional toys, four category filters, original local SVG illustrations, and an accessible demo shopping bag.

## Quick start

Requires Node.js 22.13 or newer and npm. From this repository:

```sh
npm ci
npm run build
npm start
```

Open http://localhost:3000. The server binds to `127.0.0.1` only. Stop it with Ctrl+C. After editing the source, rebuild and refresh the page; there is no development watcher. `dist/` can also be hosted on any static web host.

## Demo behavior

- Choose a category to filter the toys, or choose **All toys** to reset.
- Use a product’s **+** button to add it to the bag; the header count updates.
- Open **Bag** to adjust quantities, remove products, and view the USD subtotal.
- Quantities are limited to 99 per toy. Decreasing a quantity of one removes it.
- Close the bag with its close button, **Keep exploring**, or Escape.
- The bag lives only in memory and resets on refresh. There is no checkout, payment, account, shipping calculation, or real inventory.

No environment variables, database, runtime dependencies, external fonts, images, or APIs are required. All product names, prices, age labels, and branding are fictional sample content, not product safety claims.

## Checks

```sh
npm test
npm run lint
npm run format:check
npm run build
npm audit
```

`npm run format` applies Prettier formatting. ESLint and Prettier are development dependencies; exact versions are pinned in `package.json` and `package-lock.json`.

Tests use Node’s built-in test runner. They cover category filtering, catalog data, immutable cart updates, quantity validation, removal, exact totals, build output, local asset references, and static accessibility/responsive hooks. They do not drive a browser or prove visual layout or screen-reader behavior. The app was not launched or visually checked during implementation.

## Layout

- `index.html`: page landmarks, navigation, filters, and bag dialog.
- `src/styles.css`: shared visual tokens, responsive layouts, focus styles, and reduced-motion support.
- `src/products.js`: fictional product catalog; prices use integer cents.
- `src/store.js`: pure filtering and shopping-bag functions.
- `src/app.js`: rendering and interaction handlers.
- `assets/`: original local SVG illustrations.
- `scripts/`: public-asset build and local static server.
- `tests/`: unit and static build checks.

To contribute, edit the source rather than `dist/`, add tests for changed store behavior, and run all checks above. Dependencies and generated build output are ignored by Git.
