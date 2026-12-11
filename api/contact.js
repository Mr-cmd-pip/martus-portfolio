// POST /api/contact. Validates on the server, blocks obvious bots, rate limits, then emails the inbox.
// Env (set in Vercel): RESEND_API_KEY, CONTACT_TO (inbox), CONTACT_FROM (verified sender, e.g. "Portfolio <contact@yourdomain>").
// Without them the function answers 503 and the form falls back to a mailto link.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
// shortcut: in-memory counter is per warm instance, so it is best-effort. Move to a shared store (Upstash via Marketplace) or Vercel WAF rate limiting if abuse appears.
const hits = new Map();

const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const send = (res, status, body) => res.status(status).json(body);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body ?? {};
  // Honeypot filled or form submitted faster than a human could: pretend success, send nothing
  if (clean(body.website, 100) || Date.now() - Number(body.t) < 2500) return send(res, 200, { ok: true });

  const ip = String(req.headers['x-forwarded-for'] ?? 'unknown').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    res.setHeader('Retry-After', '600');
    return send(res, 429, { ok: false, error: 'Too many messages. Please try again in a few minutes.' });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const message = clean(body.message, 4000);
  const fields = {};
  if (name.length < 2) fields.name = 'Enter your name.';
  if (!EMAIL.test(email)) fields.email = 'Enter a valid email address.';
  if (message.length < 10) fields.message = 'Write at least 10 characters.';
  if (Object.keys(fields).length) return send(res, 400, { ok: false, error: 'Please fix the highlighted fields.', fields });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    return send(res, 503, { ok: false, error: 'The form is not set up yet. Please email me directly.' });
  }

  recent.push(now);
  hits.set(ip, recent);

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: email,
        subject: `Portfolio message from ${name.replace(/[\r\n]+/g, ' ')}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });
    if (!r.ok) throw new Error(`provider ${r.status}`);
    return send(res, 200, { ok: true });
  } catch {
    return send(res, 502, { ok: false, error: 'Could not send the message. Please email me directly.' });
  }
}

function safeParse(s) {
  try { return JSON.parse(s); } catch { return {}; }
}
