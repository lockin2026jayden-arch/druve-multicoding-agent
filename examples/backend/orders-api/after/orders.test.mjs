import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseOrder, checkStock, price } from './pricing.mjs';
import { createStore } from './store.mjs';
import { placeOrder } from './server.mjs';

const catalog = { 'kb-40': { cents: 18999, stock: 12 }, 'cap-set': { cents: 4950, stock: 0 } };
const order = (items) => JSON.stringify({ items });

test('bad input is an error value, never an exception', () => {
  assert.equal(parseOrder('{').error, 'body is not JSON');
  assert.equal(parseOrder(order([])).error, 'order has no items');
  assert.match(parseOrder(order([{ sku: 'kb-40', qty: 0 }])).error, /invalid item/);
  assert.match(parseOrder(order([{ sku: 'kb-40', qty: 1.5 }])).error, /invalid item/);
  assert.deepEqual(parseOrder(order([{ sku: 'kb-40', qty: 2 }])).items, [{ sku: 'kb-40', qty: 2 }]);
});

test('stock is checked before anything is priced or reserved', () => {
  assert.deepEqual(checkStock([{ sku: 'nope', qty: 1 }], catalog), { status: 404, error: 'unknown product nope' });
  assert.deepEqual(checkStock([{ sku: 'cap-set', qty: 1 }], catalog), { status: 409, error: 'only 0 of cap-set left' });
  assert.equal(checkStock([{ sku: 'kb-40', qty: 12 }], catalog), null);
});

test('pricing applies member discount, then coupon, then tax, in whole cents', () => {
  const r = price([{ sku: 'kb-40', qty: 2 }], catalog, { member: true, country: 'GB', coupon: 'WELCOME10' });
  assert.equal(r.subtotal, 37998);
  assert.equal(r.discount, 1900 + 3610);
  assert.equal(r.tax, 6498);
  assert.equal(r.total, 38986);
  assert.equal(price([{ sku: 'kb-40', qty: 1 }], catalog, { country: 'US', coupon: 'BOGUS' }).total, 18999, 'unknown coupon or country changes nothing');
});

test('placing an order reserves stock only when it succeeds', () => {
  const store = createStore(catalog);
  const failed = placeOrder(store, { body: order([{ sku: 'kb-40', qty: 1 }, { sku: 'cap-set', qty: 1 }]), buyer: { country: 'DE' }, now: new Date(0) });
  assert.equal(failed.status, 409);
  assert.equal(store.catalog['kb-40'].stock, 12, 'a rejected order reserves nothing');
  const ok = placeOrder(store, { body: order([{ sku: 'kb-40', qty: 2 }]), buyer: { user: 'u1', country: 'DE' }, now: new Date(0) });
  assert.equal(ok.status, 201);
  assert.equal(ok.order.id, 1);
  assert.equal(ok.order.total, 45218);
  assert.equal(store.catalog['kb-40'].stock, 10);
  assert.equal(catalog['kb-40'].stock, 12, 'the store copies its seed data');
});
