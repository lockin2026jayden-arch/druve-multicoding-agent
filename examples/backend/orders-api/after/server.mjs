// HTTP shell: reads the request, calls the core, writes the response.
// Business rules live in pricing.mjs; state lives in store.mjs.
import http from 'node:http';
import { pathToFileURL } from 'node:url';
import { parseOrder, checkStock, price } from './pricing.mjs';
import { createStore } from './store.mjs';

// request: { body, buyer, now }. Each step returns a result or a
// { status, error } that ends the request.
export function placeOrder(store, { body, buyer, now }) {
  const parsed = parseOrder(body);
  if (parsed.error) return { status: 400, error: parsed.error };
  const blocked = checkStock(parsed.items, store.catalog);
  if (blocked) return blocked;
  const receipt = price(parsed.items, store.catalog, buyer);
  store.reserve(parsed.items);
  return { status: 201, order: store.save({ user: buyer.user, ...receipt, at: now.toISOString() }) };
}

const buyerFrom = (req, url) => ({
  user: req.headers['x-user'] ?? null,
  country: req.headers['x-country'] ?? '',
  member: req.headers['x-member'] === '1',
  coupon: url.searchParams.get('coupon') ?? '',
});

export function createServer(store) {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (req.method !== 'POST' || url.pathname !== '/orders') return send(res, 404, { error: 'not found' });
    let body = '';
    for await (const chunk of req) body += chunk;
    const out = placeOrder(store, { body, buyer: buyerFrom(req, url), now: new Date() });
    send(res, out.status, out.error ? { error: out.error } : out.order);
  });
}

function send(res, status, json) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(json));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const seed = { 'kb-40': { cents: 18999, stock: 12 }, 'cap-set': { cents: 4950, stock: 0 } };
  createServer(createStore(seed)).listen(3000);
}
