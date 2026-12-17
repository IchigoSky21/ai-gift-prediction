// GET /api/pexels?query=...
// Mengembalikan SATU foto + data kredit fotografer (wajib menurut pedoman Pexels).
// Respons di-cache di CDN Vercel supaya kuota Pexels (200 req/jam) tidak cepat habis.

function originAllowed(req) {
  const raw = req.headers.origin || req.headers.referer || '';
  // GET same-origin dari fetch kadang tidak mengirim Origin; Referer tetap ada. Kosong keduanya -> tolak.
  if (!raw) return false;
  let u;
  try { u = new URL(raw); } catch { return false; }
  const host = u.host.toLowerCase();
  const own = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim().toLowerCase();
  if (own && host === own) return true;
  const extra = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  if (extra.includes(host) || extra.includes(u.origin.toLowerCase())) return true;
  return u.hostname === 'localhost' || u.hostname === '127.0.0.1';
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method Not Allowed' });
  if (!originAllowed(req)) return res.status(403).json({ error: 'Forbidden' });

  const q = String(req.query?.query ?? '').toLowerCase().replace(/[^a-z0-9 \-]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100);
  if (!q) return res.status(400).json({ error: 'Invalid query' });

  const KEY = process.env.PEXELS_API_KEY;
  if (!KEY) return res.status(500).json({ error: 'Config error' });

  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await fetch('https://api.pexels.com/v1/search?per_page=1&orientation=landscape&query=' + encodeURIComponent(q), {
      headers: { Authorization: KEY }, signal: ctrl.signal
    });
    if (r.status === 429) { res.setHeader('Cache-Control', 'no-store'); return res.status(429).json({ error: 'Rate limited' }); }
    if (!r.ok) { res.setHeader('Cache-Control', 'no-store'); return res.status(502).json({ error: 'Upstream error' }); }
    const data = await r.json();
    const p = data?.photos?.[0];
    const photo = p && p.src?.medium ? {
      src: p.src.medium,
      alt: String(p.alt || '').slice(0, 160),
      photographer: String(p.photographer || '').slice(0, 80),
      photographerUrl: p.photographer_url || '',
      pageUrl: p.url || ''
    } : null;
    // Foto untuk query yang sama jarang berubah: cache 1 hari di CDN, boleh basi 7 hari sambil revalidate.
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
    return res.status(200).json({ photo });
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(500).json({ error: 'Server error' });
  } finally { clearTimeout(t); }
}
