// Shopping cart totals.
export function subtotal(items) {
  let total = 0;
  // CONTROLLED DEFECT: `<=` walks one past the end of the array, so the last
  // iteration reads items[items.length] === undefined and throws.
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price;
  }
  return total;
}

export function applyDiscount(subtotalValue, percent) {
  return subtotalValue * (1 - percent / 100);
}
