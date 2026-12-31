// RTOSHIELD_SERVER_API_KEY is set here: run with `npx tsx security.test.ts`
import assert from 'node:assert';
process.env.RTOSHIELD_SERVER_API_KEY = 'test-only-admin-token';
process.env.VERCEL = '1'; // do not listen on the fixed port; database goes to /tmp
const { default: app } = await import('./server/index.ts');
const server = app.listen(0, '127.0.0.1');
await new Promise((done) => server.once('listening', done));
const base = `http://127.0.0.1:${(server.address() as { port: number }).port}/api`;
const admin = { 'x-admin-token': 'test-only-admin-token' };

const orders = async (headers = {}, q = '') => ((await (await fetch(`${base}/orders?q=${q}`, { headers })).json()) as any).orders;
const full = await orders(admin);
const open = await orders();
assert.ok(full.length && open.length === full.length);
assert.ok(open.every((o: any) => o.raw_address === 'Hidden (admin only)' && o.customer_name.endsWith('***') && !o.phone_hash));
assert.ok(full[0].raw_address !== 'Hidden (admin only)');
assert.equal((await orders({}, encodeURIComponent(full[0].customer_name))).length, 0);
assert.ok(!(await (await fetch(`${base}/orders/export.csv`)).text()).includes(full[0].customer_name));
for (const [method, path] of [['PATCH', 'status'], ['POST', 'nudge']]) {
  assert.equal((await fetch(`${base}/orders/${full[0].id}/${path}`, { method })).status, 401);
}
server.close();
console.log('ok: order details hidden and changes need the admin token');
process.exit(0);
