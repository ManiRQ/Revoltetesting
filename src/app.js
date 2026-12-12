import { products } from './products.js';
import {
  filterProducts,
  addToCart,
  setQuantity,
  cartLines,
  cartTotals,
  formatPrice,
  MAX_QUANTITY,
} from './store.js';

// All content comes from the bundled fictional catalog, never user HTML.
const grid = document.querySelector('#products');
const dialog = document.querySelector('#bag-dialog');
const openBag = document.querySelector('#open-bag');
const status = document.querySelector('#cart-status');
let cart = {};
let toastTimer;

function toyArt(product) {
  return `<svg viewBox="0 0 240 240" role="img" aria-label="Illustration of ${product.name}"><use href="assets/toys.svg#${product.id}"/></svg>`;
}
function renderProducts(category = 'All') {
  const visible = filterProducts(category);
  grid.innerHTML = visible
    .map(
      (product) =>
        `<article class="product-card"><div class="product-image">${toyArt(product)}${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}<button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag">+</button></div><div class="product-details"><div><h3>${product.name}</h3><p>${product.category} · ${product.age}</p></div><span class="price">${formatPrice(product.price)}</span></div></article>`,
    )
    .join('');
  document.querySelector('#results-count').textContent =
    `${visible.length} little wonder${visible.length === 1 ? '' : 's'}`;
}
function announce(message) {
  clearTimeout(toastTimer);
  status.textContent = message;
  toastTimer = setTimeout(() => {
    status.textContent = '';
  }, 3500);
}
function renderBag() {
  const lines = cartLines(cart);
  const totals = cartTotals(cart);
  document.querySelector('#bag-count').textContent = totals.count;
  openBag.setAttribute(
    'aria-label',
    `Open shopping bag, ${totals.count} item${totals.count === 1 ? '' : 's'}`,
  );
  document.querySelector('#subtotal').textContent = formatPrice(
    totals.subtotal,
  );
  document.querySelector('#bag-items').innerHTML = lines.length
    ? lines
        .map(
          (product) =>
            `<article class="bag-line">${toyArt(product)}<div><h3>${product.name}</h3><p>${formatPrice(product.price)} each</p><div class="quantity"><button type="button" data-id="${product.id}" data-action="decrease" aria-label="Decrease ${product.name} quantity">−</button><span aria-label="Quantity ${product.quantity}">${product.quantity}</span><button type="button" data-id="${product.id}" data-action="increase" aria-label="Increase ${product.name} quantity" ${product.quantity >= MAX_QUANTITY ? 'disabled' : ''}>+</button></div></div><div><p>${formatPrice(product.quantity * product.price)}</p><button class="remove-button" type="button" data-id="${product.id}" data-action="remove" aria-label="Remove ${product.name}">Remove</button></div></article>`,
        )
        .join('')
    : '<div class="empty-bag"><h3>A little room for wonder.</h3><p>Your bag is empty. Explore the toys and add a little joy.</p></div>';
}
document.querySelector('.filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  document
    .querySelectorAll('[data-category]')
    .forEach((item) =>
      item.setAttribute('aria-pressed', String(item === button)),
    );
  renderProducts(button.dataset.category);
});
grid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const product = products.find((item) => item.id === button.dataset.add);
  const atLimit = cart[product.id] === MAX_QUANTITY;
  cart = addToCart(cart, product.id);
  renderBag();
  announce(
    atLimit
      ? `Maximum of ${MAX_QUANTITY} per toy reached.`
      : `${product.name} added to your bag.`,
  );
});
document.querySelector('#bag-items').addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { id, action } = button.dataset;
  const quantity =
    action === 'remove' ? 0 : cart[id] + (action === 'increase' ? 1 : -1);
  cart = setQuantity(cart, id, quantity);
  renderBag();
  // Rendering replaces controls: restore focus to the equivalent or next useful control.
  const replacement =
    dialog.querySelector(
      `[data-id="${id}"][data-action="${action}"]:not(:disabled)`,
    ) ||
    dialog.querySelector('[data-action]:not(:disabled)') ||
    document.querySelector('#keep-playing');
  replacement.focus();
  const totals = cartTotals(cart);
  // Keep announcements inside the modal so screen readers can reach them.
  document.querySelector('#bag-title').textContent =
    `Your play bag (${totals.count})`;
  document.querySelector('#bag-status').textContent =
    `${totals.count} items in bag. Subtotal ${formatPrice(totals.subtotal)}.`;
});
openBag.addEventListener('click', () => dialog.showModal());
document
  .querySelectorAll('#close-bag, #keep-playing')
  .forEach((button) => button.addEventListener('click', () => dialog.close()));
dialog.addEventListener('close', () => openBag.focus());
document.querySelector('#year').textContent = new Date().getFullYear();
renderProducts();
renderBag();
