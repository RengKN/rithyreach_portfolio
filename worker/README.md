# Chat assistant and Telegram alerts

This Cloudflare Worker keeps the secret keys away from the website. The site works without it; the chat button appears only after step 4.

You need a free Cloudflare account and, for the chat, a Claude API key from https://platform.claude.com.

1. Install and sign in:

   ```
   cd worker
   npm install
   npx wrangler login
   ```

2. Add the keys. Each command asks you to paste the value, so it never ends up in a file:

   ```
   npx wrangler secret put ANTHROPIC_API_KEY
   ```

   For Telegram alerts (optional), create a bot with @BotFather, send your bot any message, and open `https://api.telegram.org/bot<TOKEN>/getUpdates` to find your chat id. Then:

   ```
   npx wrangler secret put TELEGRAM_BOT_TOKEN
   npx wrangler secret put TELEGRAM_CHAT_ID
   ```

3. Publish it with `npm run deploy`. It prints an address ending in `workers.dev`.

4. Put that address, without a slash at the end, in `CONFIG.workerUrl` at the top of `assets/site.js`. Run `node tools/build.mjs` and push.

Deploy again after changing `src/projects.mjs`, because the assistant learns the projects from that file.

## Cost and limits

- Set a monthly spend limit in the Claude Console before you publish. The worker allows 8 requests a minute per visitor and only answers your own site, but a spend limit is the real safety net.
- The model is `MODEL` in `wrangler.toml`. It is set to `claude-opus-5-6`. `claude-haiku-5-5` costs 40 times less per token and may be enough for short answers like these.
- Claude Opus 5.6 requires Anthropic to keep requests for 30 days.
- If a safety filter declines a question, Anthropic retries it on another model (`fallbacks` in `src/index.js`).
