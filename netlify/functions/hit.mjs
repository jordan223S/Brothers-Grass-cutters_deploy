// Counts a visit to the site. Each visit is stored as its own record, so
// two people arriving at the same moment can never overwrite each other.
import { getStore } from '@netlify/blobs';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);

  const ua = req.headers.get('user-agent') || '';
  if (/bot|crawl|spider|preview|monitor|curl|wget/i.test(ua)) {
    return json({ ok: true, skipped: true });
  }

  let body = {};
  try {
    body = await req.json();
  } catch {
    /* an empty body is fine */
  }

  const src = body.src === 'qr' ? 'qr' : 'web';
  const day = new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Melbourne' });
  const key = `${day}/${src}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  await getStore('hits').set(key, '1');
  return json({ ok: true });
};

export const config = { path: '/api/hit' };
