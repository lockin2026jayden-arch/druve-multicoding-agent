// Pricing core. Pure: no I/O, no clock, no shared state, so every rule can
// be read and tested on its own. Money is integer cents throughout.

export const TAX = { GB: 0.2, DE: 0.19 };
export const MEMBER_DISCOUNT = 0.05;
export const MAX_QTY = 99;

const COUPONS = {
  WELCOME10: (cents) => Math.round(cents * 0.1),
  FIVEOFF: (cents) => (cents > 5000 ? 500 : 0),
};

// Returns { items } or { error }. Never throws on bad input.
export function parseOrder(body) {
  let data;
  try { data = JSON.parse(body); } catch { return { error: 'body is not JSON' }; }
  const items = data?.items;
  if (!Array.isArray(items) || items.length === 0) return { error: 'order has no items' };
  const bad = items.find((i) => typeof i?.sku !== 'string' || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > MAX_QTY);
  if (bad) return { error: `invalid item: ${JSON.stringify(bad)}` };
  return { items };
}

// Checks every line against the catalogue before anything is priced.
export function checkStock(items, catalog) {
  for (const { sku, qty } of items) {
    const product = catalog[sku];
    if (!product) return { status: 404, error: `unknown product ${sku}` };
    if (product.stock < qty) return { status: 409, error: `only ${product.stock} of ${sku} left` };
  }
  return null;
}

// buyer: { member, country, coupon }. Returns every figure the receipt shows.
export function price(items, catalog, buyer) {
  const lines = items.map(({ sku, qty }) => ({ sku, qty, cents: catalog[sku].cents * qty }));
  const subtotal = lines.reduce((sum, l) => sum + l.cents, 0);
  const member = buyer.member ? Math.round(subtotal * MEMBER_DISCOUNT) : 0;
  const coupon = COUPONS[buyer.coupon]?.(subtotal - member) ?? 0;
  const taxable = subtotal - member - coupon;
  const tax = Math.round(taxable * (TAX[buyer.country] ?? 0));
  return { lines, subtotal, discount: member + coupon, tax, total: taxable + tax };
}
