// Slide Studio proxy for Cloudflare Workers.
// Keeps the Anthropic API key on the server so people using the tool never see it.
// Secrets / variables to set in Cloudflare:
//   ANTHROPIC_API_KEY  (secret)  your key from console.anthropic.com
//   ALLOWED_ORIGINS    (text)    comma-separated, e.g. https://yourname.github.io
//   MODEL              (text)    optional, default claude-sonnet-5-5
//   MAX_TOKENS         (text)    optional, default 16000

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    const ok = allowed.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': ok ? origin : 'null',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Vary': 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers: cors });
    if (req.method !== 'POST' || !ok) return new Response('Forbidden', { status: 403, headers: cors });

    let body;
    try { body = await req.json(); } catch { return new Response('Bad JSON', { status: 400, headers: cors }); }
    if (!Array.isArray(body.messages) || !body.messages.length) return new Response('No messages', { status: 400, headers: cors });

    const allowedModels = ['claude-sonnet-5-5', 'claude-opus-5-5', 'claude-haiku-5-5'];
    const model = allowedModels.includes(body.model) ? body.model : (env.MODEL || 'claude-sonnet-5-5');
    const maxTokens = Math.min(Number(body.max_tokens) || 8000, Number(env.MAX_TOKENS) || 16000);

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({ model, max_tokens: maxTokens, messages: body.messages }),
    });
    return new Response(await r.text(), { status: r.status, headers: { ...cors, 'content-type': 'application/json' } });
  },
};
