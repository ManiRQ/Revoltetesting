import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/products.js';
import {
  filterProducts,
  setQuantity,
  addToCart,
  cartLines,
  cartTotals,
  formatPrice,
} from '../src/store.js';

test('catalog has eight unique toys, integer cents and four complete categories', () => {
  assert.equal(products.length, 8);
  assert.equal(new Set(products.map((p) => p.id)).size, 8);
  assert.equal(new Set(products.map((p) => p.category)).size, 4);
  assert.ok(products.every((p) => Number.isInteger(p.price) && p.price > 0));
});
test('All and each category return only the expected toys; unknown category is empty', () => {
  assert.deepEqual(filterProducts('All'), products);
  for (const category of new Set(products.map((p) => p.category))) {
    const result = filterProducts(category);
    assert.equal(result.length, 2);
    assert.ok(result.every((p) => p.category === category));
  }
  assert.deepEqual(filterProducts('unknown'), []);
});
test('adding a toy repeatedly increments one line without mutating previous state', () => {
  const original = {};
  const once = addToCart(original, 'bear');
  const twice = addToCart(once, 'bear');
  assert.deepEqual(original, {});
  assert.equal(once.bear, 1);
  assert.equal(twice.bear, 2);
  assert.equal(cartLines(twice).length, 1);
});
test('quantities can increase, decrease and remove at zero', () => {
  let cart = setQuantity({}, 'bear', 3);
  cart = setQuantity(cart, 'bear', 2);
  assert.equal(cart.bear, 2);
  assert.deepEqual(setQuantity(cart, 'bear', 0), {});
});
test('invalid quantities and unknown products are rejected; repeated adds cap at 99', () => {
  for (const quantity of [-1, 100, 1.5, NaN, '2', Infinity])
    assert.throws(() => setQuantity({}, 'bear', quantity), RangeError);
  assert.throws(() => addToCart({}, 'unknown'), RangeError);
  assert.throws(() => setQuantity({}, 'unknown', 0), RangeError);
  assert.equal(addToCart({ bear: 99 }, 'bear').bear, 99);
});
test('empty and mixed bag totals use exact integer arithmetic', () => {
  assert.deepEqual(cartTotals({}), { count: 0, subtotal: 0 });
  assert.deepEqual(cartTotals({ bear: 2, blocks: 3 }), {
    count: 5,
    subtotal: 15800,
  });
  assert.equal(formatPrice(15800), '$158.00');
  assert.equal(formatPrice(0), '$0.00');
});
