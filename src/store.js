import { products } from './products.js';

export const MAX_QUANTITY = 99;
export function filterProducts(category) {
  return category === 'All'
    ? [...products]
    : products.filter((product) => product.category === category);
}
export function setQuantity(cart, id, quantity) {
  if (!products.some((product) => product.id === id))
    throw new RangeError('Unknown toy');
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > MAX_QUANTITY)
    throw new RangeError('Quantity must be a whole number from 0 to 99');
  const next = { ...cart };
  if (quantity === 0) delete next[id];
  else next[id] = quantity;
  return next;
}
export function addToCart(cart, id) {
  return setQuantity(cart, id, Math.min((cart[id] ?? 0) + 1, MAX_QUANTITY));
}
export function cartLines(cart) {
  return products
    .filter((product) => cart[product.id] > 0)
    .map((product) => ({ ...product, quantity: cart[product.id] }));
}
export function cartTotals(cart) {
  return cartLines(cart).reduce(
    (total, product) => ({
      count: total.count + product.quantity,
      subtotal: total.subtotal + product.price * product.quantity,
    }),
    { count: 0, subtotal: 0 },
  );
}
export function formatPrice(cents) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100);
}
