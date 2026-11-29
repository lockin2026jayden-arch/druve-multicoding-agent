// BEFORE: a working but hard-to-audit order endpoint. Kept as the
// counter-example; see ../after for the same behaviour, reviewable.
import http from 'node:http';

let db = { products: { 'kb-40': { name: 'Keyform 40', price: 189.99, stock: 12 }, 'cap-set': { name: 'Keycap set', price: 49.5, stock: 0 } }, orders: [] };

function handleOrder(req, res, body, userId, country, couponCode, isMember, sendEmail, debug) {
  let data;
  try { data = JSON.parse(body); } catch (e) { res.writeHead(400); res.end('bad json'); return; }
  if (data && data.items && data.items.length > 0) {
    let total = 0;
    let lines = [];
    for (let i = 0; i < data.items.length; i++) {
      let it = data.items[i];
      if (it.sku && db.products[it.sku]) {
        if (it.qty && it.qty > 0 && it.qty < 100) {
          if (db.products[it.sku].stock >= it.qty) {
            let p = db.products[it.sku].price * it.qty;
            if (isMember) { p = p * 0.95; }
            total = total + p;
            lines.push({ sku: it.sku, qty: it.qty, price: p });
          } else {
            res.writeHead(409); res.end(JSON.stringify({ error: 'out of stock: ' + it.sku })); return;
          }
        } else {
          res.writeHead(400); res.end(JSON.stringify({ error: 'bad qty' })); return;
        }
      } else {
        res.writeHead(404); res.end(JSON.stringify({ error: 'no such product' })); return;
      }
    }
    if (couponCode) {
      if (couponCode == 'WELCOME10') { total = total - total * 0.1; }
      else if (couponCode == 'FIVEOFF') { if (total > 50) total = total - 5; }
    }
    if (country == 'GB') total = total * 1.2; else if (country == 'DE') total = total * 1.19; else total = total * 1.0;
    total = Math.round(total * 100) / 100;
    for (let i = 0; i < lines.length; i++) db.products[lines[i].sku].stock -= lines[i].qty;
    let order = { id: db.orders.length + 1, userId, lines, total, at: new Date().toISOString() };
    db.orders.push(order);
    if (sendEmail) { if (debug) console.log('would email', userId); }
    res.writeHead(201, { 'content-type': 'application/json' });
    res.end(JSON.stringify(order));
  } else {
    res.writeHead(400); res.end(JSON.stringify({ error: 'no items' }));
  }
}

http.createServer((req, res) => {
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    if (req.method === 'POST' && req.url === '/orders') handleOrder(req, res, body, req.headers['x-user'], req.headers['x-country'], new URL(req.url, 'http://x').searchParams.get('coupon'), req.headers['x-member'] === '1', true, false);
    else { res.writeHead(404); res.end(); }
  });
}).listen(3000);
