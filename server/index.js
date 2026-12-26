import express from 'express';
import { render, biz, title, description } from '../dist/ssr.js';

const app = express();
const PORT = process.env.PORT || 3000;
const SITE = (process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || `http://localhost:${PORT}`).replace(/\/$/, '');
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (SITE.startsWith('https://')) res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  next();
});

let Quote = null;
if (process.env.MONGODB_URI) {
  const { default: mongoose } = await import('mongoose');
  mongoose.connect(process.env.MONGODB_URI).catch(e => console.error('MongoDB:', e.message));
  mongoose.set('bufferTimeoutMS', 5000);
  Quote = mongoose.model('Quote', new mongoose.Schema(
    { name: String, phone: String, from: String, to: String, goods: String }, { timestamps: true }));
}

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ld = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'LocalBusiness', name: biz.name, url: SITE,
  telephone: biz.phones.map(p => '+91' + p), description, areaServed: 'India',
  ...(biz.city && {
    address: {
      '@type': 'PostalAddress',
      streetAddress: biz.address,
      addressLocality: biz.city,
      addressRegion: biz.region,
      postalCode: biz.postalCode,
      addressCountry: 'IN'
    }
  })
}).replace(/</g, '\\u003c');

const page = `<!DOCTYPE html><html lang="en-IN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}/">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}/"><meta property="og:type" content="website">
<script type="application/ld+json">${ld}</script>
<link rel="stylesheet" href="/style.css"></head>
<body><div id="root">${render()}</div><script src="/app.js" defer></script></body></html>`;

app.set('trust proxy', 1);
app.use(express.json({ limit: '5kb' }));
app.get('/', (req, res) => res.type('html').send(page));
app.get('/robots.txt', (req, res) => res.type('text').send(`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`));
app.get('/sitemap.xml', (req, res) => res.type('xml').send(
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}/</loc></url></urlset>`));

const hits = new Map();
setInterval(() => hits.clear(), 600000).unref();
app.post('/api/quote', async (req, res) => {
  const n = (hits.get(req.ip) || 0) + 1;
  hits.set(req.ip, n);
  if (n > 10) return res.status(429).json({ error: 'Too many requests' });
  const b = req.body || {};
  if (b.website) return res.json({ ok: true });
  const data = Object.fromEntries(['name', 'phone', 'from', 'to', 'goods'].map(k => [k, String(b[k] ?? '').trim().slice(0, 300)]));
  if (!data.name || !data.from || !data.to || !/^\d{10}$/.test(data.phone)) return res.status(400).json({ error: 'Invalid data' });
  if (!Quote) return res.status(503).json({ error: 'Database not set up' });
  try { await Quote.create(data); res.status(201).json({ ok: true }); }
  catch (e) { console.error(e.message); res.status(500).json({ error: 'Save failed' }); }
});
app.use(express.static('dist/public'));
app.listen(PORT, () => console.log(`Running on ${SITE}`));
