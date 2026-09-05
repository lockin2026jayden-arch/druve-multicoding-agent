import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subtotal } from './cart.mjs';

test('subtotal sums item prices', () => {
  assert.equal(subtotal([{ price: 10 }, { price: 5 }]), 15);
});
