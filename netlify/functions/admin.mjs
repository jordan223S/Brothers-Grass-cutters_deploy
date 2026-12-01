// Password-protected admin API: list bookings and counts, change a status, delete.
import { getStore } from '@netlify/blobs';
import { scryptSync, timingSafeEqual } from 'node:crypto';

// The admin password is stored only as a salted one-way hash, so it is safe in a
// public repo. To use a different password, set ADMIN_PASSWORD in Netlify
// (Site configuration > Environment variables); that takes over from this hash.
const SALT = '154e46ebe1856d504638d5878ba22651';
const HASH = 'ff88d78861e2354443b24e7ffd48620f327278453cc021e37c6cea6390d5fe82';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function authed(req) {
  const got = req.headers.get('x-admin-password') || '';
  if (!got || got.length > 200) return false;
  const env = process.env.ADMIN_PASSWORD;
  if (env) {
    const a = Buffer.from(got);
    const b = Buffer.from(env);
    return a.length === b.length && timingSafeEqual(a, b);
  }
  return timingSafeEqual(scryptSync(got, Buffer.from(SALT, 'hex'), 32), Buffer.from(HASH, 'hex'));
}

const STATUSES = ['new', 'confirmed', 'done', 'cancelled'];
const ID = /^\d{13}-[a-z0-9]+$/;

async function readStats() {
  const { blobs } = await getStore({ name: 'hits', consistency: 'strong' }).list();
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Melbourne' });
  const days = {};
  let views = 0;
  let scans = 0;
  for (const { key } of blobs) {
    const [day, src] = key.split('/');
    const d = (days[day] ||= { views: 0, scans: 0 });
    d.views++;
    views++;
    if (src === 'qr') {
      d.scans++;
      scans++;
    }
  }
  const last7 = [];
  for (let i = 6; i >= 0; i--) {
    const day = new Date(Date.now() - i * 86400000).toLocaleDateString('en-CA', {
      timeZone: 'Australia/Melbourne',
    });
    last7.push({ day, ...(days[day] || { views: 0, scans: 0 }) });
  }
  return { views, scans, today: days[today] || { views: 0, scans: 0 }, last7 };
}

export default async (req) => {
  if (!authed(req)) {
    await sleep(700); // slows down password guessing
    return json({ error: 'Wrong password' }, 401);
  }

  // "strong" so a booking that was just sent shows up straight away, not up to a minute later.
  const store = getStore({ name: 'submissions', consistency: 'strong' });

  if (req.method === 'GET') {
    const { blobs } = await store.list();
    const keys = blobs.map((b) => b.key).sort().reverse().slice(0, 500);
    const items = (await Promise.all(keys.map((k) => store.get(k, { type: 'json' })))).filter(Boolean);
    return json({ items, stats: await readStats() });
  }

  if (req.method === 'POST') {
    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: 'Bad request' }, 400);
    }
    if (!ID.test(String(body.id || ''))) return json({ error: 'Bad id' }, 400);

    if (body.action === 'delete') {
      await store.delete(body.id);
      return json({ ok: true });
    }
    if (body.action === 'status' && STATUSES.includes(body.status)) {
      const cur = await store.get(body.id, { type: 'json' });
      if (!cur) return json({ error: 'Not found' }, 404);
      cur.status = body.status;
      await store.setJSON(body.id, cur);
      return json({ ok: true });
    }
    return json({ error: 'Unknown action' }, 400);
  }

  return json({ error: 'Not allowed' }, 405);
};

export const config = { path: '/api/admin' };
