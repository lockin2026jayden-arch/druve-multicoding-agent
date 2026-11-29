// In-memory store. The only module that mutates state, behind three verbs.

export function createStore(products) {
  const catalog = structuredClone(products);
  const orders = [];
  return {
    catalog,
    reserve(items) { for (const { sku, qty } of items) catalog[sku].stock -= qty; },
    save(order) { const saved = { id: orders.length + 1, ...order }; orders.push(saved); return saved; },
  };
}
