// Saves a booking or monthly-plan request from the website.
import { getStore } from '@netlify/blobs';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const clean = (v, max = 500) =>
  String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Bad request' }, 400);
  }

  // Honeypot: real people leave this empty. Pretend success so bots move on.
  if (body['bot-field']) return json({ ok: true });

  const type = body.type === 'plan' ? 'plan' : 'booking';
  const name = clean(body.name, 100);
  const phone = clean(body.phone, 30);
  const address = clean(body.address, 200);
  if (!name || phone.replace(/\D/g, '').length < 8 || address.length < 8) {
    return json({ error: 'Missing details' }, 400);
  }

  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const record = {
    id,
    type,
    status: 'new',
    created: new Date().toISOString(),
    name,
    phone,
    email: clean(body.email, 120),
    address,
    services: clean(body.services, 200),
    front_yard: clean(body.front_yard, 20),
    back_yard: clean(body.back_yard, 20),
    weed_pulling: body.weed_pulling ? 'Yes' : '',
    first_time: body.first_time ? 'Yes' : '',
    preferred_day: clean(body.preferred_day, 20),
    preferred_time: clean(body.preferred_time, 20),
    notes: clean(body.notes, 1000),
    estimate: clean(body.estimate, 20),
    last_cut: clean(body.last_cut, 200),
  };

  await getStore('submissions').setJSON(id, record);
  return json({ ok: true, id });
};

export const config = { path: '/api/submit' };
