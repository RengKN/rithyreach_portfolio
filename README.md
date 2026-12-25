# Portfolio of Rin Rithyreach

Live site: https://rinrithyreach.github.io/rithyreach_portfolio/ (Khmer: `/km/`)

A static site with no framework. A small Node script (nothing to install) writes the Khmer pages, case studies and sitemap.

## Change something

| To change | Edit |
| --- | --- |
| Text on the English home page | `index.html` (leave the parts between `<!-- build:... -->` markers) |
| Khmer text on the home page | `src/km.json` |
| Projects, case studies, design pieces | `src/projects.mjs` |
| Colours, layout | `assets/site.css` |
| Behaviour, statistics and chat settings | `assets/site.js` |

Then run:

```
node tools/build.mjs         # write the pages
node tools/check-links.mjs   # look for broken links (add --external for other websites)
node tools/serve.mjs         # preview at http://127.0.0.1:8080
```

Commit everything, including the generated pages. GitHub Pages serves the files as they are.

## Switch on the extras

- **Visitor statistics:** create a free site at goatcounter.com and put its code in `CONFIG.goatcounter` at the top of `assets/site.js`.
- **Chat assistant and Telegram alerts:** follow `worker/README.md`.
- **Own domain:** change `SITE` in `tools/build.mjs`, rebuild, set the domain in the repository's Pages settings, and add it to `ALLOWED_ORIGINS` in `worker/wrangler.toml`.

GitHub Actions checks the pages, links and Lighthouse scores on every push, and checks the project links again every Monday.
