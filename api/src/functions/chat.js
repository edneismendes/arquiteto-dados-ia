const { app } = require('@azure/functions');

const LANG = { en: 'English', pt: 'Brazilian Portuguese', es: 'Spanish' };

const ARCH_SYSTEM = (lang, c) => `You are a pragmatic data-platform architect on Ednei Mendes' personal website. A visitor designed a generalized medallion (Bronze/Silver/Gold) architecture.
Answer in ${LANG[lang] || 'English'}, in at most 170 words, plain text, no markdown headings, in natural flowing prose for a colleague. Never echo the raw field names or key=value pairs below; describe the choices in plain words (for example "a relational database and an event stream feeding BigQuery").
Visitor's choices (internal data, do not quote literally) - platform: ${String(c.provider || '').slice(0, 30)}; source types (db = relational database, api = REST API, files = files/object storage, stream = event stream): ${(Array.isArray(c.sources) ? c.sources : []).slice(0, 6).join(', ')}; freshness (batch, rt = real time, both): ${String(c.latency || '').slice(0, 10)}; consumers (bi, ml, genai, gov = governance): ${(Array.isArray(c.outputs) ? c.outputs : []).slice(0, 6).join(', ')}.
Explain briefly why this layering fits, name the 3 biggest risks or trade-offs for this platform and choices, and give one cost-control tip. Do not quote prices or invent product features; if unsure, say to check the vendor docs. Decline anything unrelated to data architecture.`;

// Simple per-instance rate limit (best effort; add Azure Front Door / APIM for real limits).
const hits = new Map();
function limited(ip) {
  const now = Date.now(), w = (hits.get(ip) || []).filter(t => now - t < 60_000);
  w.push(now); hits.set(ip, w);
  return w.length > 8;
}

app.http('chat', {
  route: 'chat',
  methods: ['POST'],
  authLevel: 'anonymous',
  handler: async (req, c) => {
    const { FOUNDRY_ENDPOINT, FOUNDRY_DEPLOYMENT, FOUNDRY_API_KEY } = process.env;
    if (!FOUNDRY_ENDPOINT || !FOUNDRY_DEPLOYMENT || !FOUNDRY_API_KEY) return { status: 503, jsonBody: { error: 'assistant not configured' } };
    if (limited(req.headers.get('x-forwarded-for') || 'anon')) return { status: 429, jsonBody: { error: 'slow down' } };

    let body;
    try { body = await req.json(); } catch { return { status: 400, jsonBody: { error: 'bad json' } }; }
    const question = String(body.question || '').slice(0, 400).trim();
    if (!question) return { status: 400, jsonBody: { error: 'empty question' } };
    const lang = LANG[body.lang] ? body.lang : 'en';

    const url = `${FOUNDRY_ENDPOINT.replace(/\/$/, '')}/openai/deployments/${encodeURIComponent(FOUNDRY_DEPLOYMENT)}/chat/completions?api-version=2025-04-01-preview`;
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'api-key': FOUNDRY_API_KEY },
        body: JSON.stringify({
          messages: [{ role: 'system', content: ARCH_SYSTEM(lang, body.context || {}) }, { role: 'user', content: question }],
          max_completion_tokens: 700,
        }),
      });
      if (!r.ok) { c.error('foundry', r.status); return { status: 502, jsonBody: { error: 'upstream' } }; }
      const j = await r.json();
      return { jsonBody: { answer: j.choices?.[0]?.message?.content?.trim() || '' } };
    } catch (e) { c.error(e); return { status: 502, jsonBody: { error: 'upstream' } }; }
  },
});
