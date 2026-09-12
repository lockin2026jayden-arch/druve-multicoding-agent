import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchUser } from './api.mjs';
import { getUser } from './caller.mjs';

// Passes ONLY if both api.mjs and caller.mjs are changed together.
test('fetchUser takes an options object, end to end', () => {
  assert.equal(fetchUser({ id: 7 }).id, 7);
  assert.equal(getUser({ id: 9 }).id, 9);
});
