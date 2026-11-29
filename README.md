# janackeh.me, personal site

The personal portfolio site for **Janackeh Blackwell**: customer operations, complex case investigation and practical AI workflows.

Live at **[janackeh.me](https://janackeh.me)**.

## What's here

- `index.html`: homepage with hero, Resolution Engine, selected work, approach, experience, learning, skills, about and contact
- `demo/`: the [call-note drafting demo](https://janackeh.me/demo/) (also a [standalone repo](https://github.com/janackeh/call-note-drafting-demo))
- `investigation/`: the mispick investigation demo
- `case-study/`: case study write-ups, including `case-study/mispick-verification/`
- `tokens.css`: shared design tokens, buttons, capsule nav and footer, loaded by every page
- `base.css`, `style.css`: homepage reset and layout
- `site.js`: shared nav menu and current-section behavior; `app.js`: the homepage Resolution Engine
- `assets/`: images and the self-hosted JetBrains Mono font (OFL, license in `assets/fonts/`)
- `docs/design/stage2-spec/`: the design spec this version follows (not part of the deploy package)

## Features

- One light theme from shared tokens; text and focus colors checked to WCAG 2.2 AA
- Keyboard accessible tablist, disclosure menu and skip link
- Respects reduced motion
- Fully static: no backend, no build step, no tracking

## Run locally

```bash
python3 -m http.server 8000
# visit http://localhost:8000 (serve from the repo root; pages use root-relative paths)
```

## Deploy

The site is hosted on **Cloudflare Workers (static assets)**, Worker `index`. To deploy:

1. Build a package of the repo contents with the folder layout intact, leaving out `.git`, `docs/` and `banner.html` (an unlinked banner source).
2. Cloudflare dashboard, Workers and Pages, the `index` Worker, create a new deployment.
3. Upload the package and deploy.
4. Hard refresh janackeh.me and check every page.

To roll back, use the Worker's Deployments tab and roll back to the previous version.

## Tech

- Vanilla HTML, CSS and JavaScript
- [Satoshi](https://www.fontshare.com/fonts/satoshi) (Fontshare) and JetBrains Mono (self-hosted)

## Author

**Janackeh Blackwell**: [janackeh.me](https://janackeh.me), [LinkedIn](https://www.linkedin.com/in/janackeh/), [GitHub](https://github.com/janackeh)

## License

[MIT](./LICENSE). The design and code are free to learn from. Personal content and case-study material are © Janackeh Blackwell.
