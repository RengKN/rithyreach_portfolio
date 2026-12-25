// Two small jobs for the portfolio, so that no secret ever reaches the browser:
//   POST /chat     answers questions about the portfolio with Claude
//   POST /notify   sends a Telegram message when someone uses the contact form
import Anthropic from '@anthropic-ai/sdk';
import { projects } from '../../src/projects.mjs';

const MAX_TURNS = 9;        // messages kept from the conversation
const MAX_CHARS = 500;      // longest question
const MAX_REPLY = 4000;     // longest earlier answer accepted back from the browser

const SYSTEM = `You answer visitors' questions on the portfolio website of Rin Rithyreach, a web developer and graphic designer in Phnom Penh, Cambodia.

Use only the facts below. If they do not answer the question, say you do not know and point to the contact form on the page. Never guess prices, dates, availability, clients or results, and never agree to work or make promises on Rin Rithyreach's behalf. Politely decline anything unrelated to this portfolio.

Reply in the language of the visitor's last message, Khmer or English. Keep it to one to three short sentences of plain text, with no markdown. Refer to Rin Rithyreach by name or as "they".

Experience:
- 2026 to present: Marketing. Plans campaigns and creates promotional content.
- 2024 to 2025: Web Developer and Graphic Designer at Prince Supermarket. Built responsive web applications and created brand identities and marketing materials.

Services: web development, graphic design, CMS development with Laravel, e-commerce solutions.

Projects:
${projects.map(p => `- ${p.title.en} (${p.tags.join(', ')}): ${p.card.en} Includes: ${p.built.en.join('; ')}.${p.offline ? ' The public demo is offline at the moment.' : ''}`).join('\n')}

Contact: the form on this page, or Telegram through the button beside it.`;

const isText = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;

function validMessages(list) {
  if (!Array.isArray(list) || !list.length || list.length > MAX_TURNS || list.length % 2 === 0) return null;
  const ok = list.every((m, i) => m && m.role === (i % 2 ? 'assistant' : 'user') && isText(m.content, i % 2 ? MAX_REPLY : MAX_CHARS));
  return ok ? list.map(({ role, content }) => ({ role, content })) : null;
}

async function chat(body, env, client) {
  const messages = validMessages(body.messages);
  if (!messages) return [400, { error: 'bad_request' }];
  try {
    const res = await client.beta.messages.create({
      model: env.MODEL,
      max_tokens: 2000,
      output_config: { effort: 'low' },
      system: SYSTEM,
      messages,
      // if a safety filter declines a harmless question, Anthropic retries it on another model
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default'
    });
    if (res.stop_reason === 'refusal') return [200, { reply: body.lang === 'km' ? 'សុំទោស ខ្ញុំឆ្លើយសំណួរនេះមិនបានទេ។' : 'Sorry, I cannot help with that one.' }];
    const reply = res.content.filter(b => b.type === 'text').map(b => b.text).join('').trim();
    return reply ? [200, { reply }] : [502, { error: 'empty_reply' }];
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) return [429, { error: 'busy' }];
    if (err instanceof Anthropic.APIError) console.error('Claude API error', err.status, err.message);
    else console.error('Chat failed', err);
    return [502, { error: 'unavailable' }];
  }
}

async function notify(body, env) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return [404, { error: 'not_configured' }];
  const { name, email, type, message } = body;
  if (!isText(name, 100) || !isText(email, 200) || !isText(type, 60) || !isText(message, 5000)) return [400, { error: 'bad_request' }];
  const text = `New portfolio enquiry\n\nName: ${name}\nEmail: ${email}\nProject: ${type}\n\n${message}`.slice(0, 4000);
  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text })   // plain text: nothing a visitor types is treated as markup
  });
  return res.ok ? [200, { ok: true }] : [502, { error: 'telegram_failed' }];
}

export function createHandler(makeClient) {
  return {
    async fetch(req, env) {
      const origin = req.headers.get('Origin') || '';
      const allowed = env.ALLOWED_ORIGINS.split(',').map(s => s.trim()).includes(origin);
      const cors = allowed ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' } : {};
      const send = (status, data) => new Response(data ? JSON.stringify(data) : null, { status, headers: { 'Content-Type': 'application/json', ...cors } });

      if (!allowed) return send(403, { error: 'forbidden' });
      if (req.method === 'OPTIONS') return send(204);
      const job = { '/chat': chat, '/notify': notify }[new URL(req.url).pathname];
      if (!job || req.method !== 'POST') return send(404, { error: 'not_found' });

      const { success } = await env.LIMITER.limit({ key: req.headers.get('CF-Connecting-IP') || 'unknown' });
      if (!success) return send(429, { error: 'slow_down' });

      let body;
      try { body = await req.json(); } catch { return send(400, { error: 'bad_request' }); }
      if (!body || typeof body !== 'object') return send(400, { error: 'bad_request' });
      return send(...await job(body, env, job === chat ? makeClient(env) : null));
    }
  };
}

export default createHandler(env => new Anthropic({ apiKey: env.ANTHROPIC_API_KEY }));
