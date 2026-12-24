# AGENTS.md

Guidance for coding agents. See [README.md](README.md) for the project structure, tech stack, and how to update content or add gallery photos.

This is the public website of a real wedding venue: a React 19 single-page app in plain JavaScript (no TypeScript), built with Vite and hosted on GitHub Pages. It has no backend.

## Commands

```bash
npm install       # needs Node 22.13 or later; .nvmrc has the deployment version
npm run dev
npm run lint
npm run build
npm run images    # after adding or replacing a JPG in public/img/web
```

There is no test suite. Before finishing a change, run `npm run lint` and `npm run build`, as the deployment does. For visual changes, also check the page in a browser at mobile and desktop widths.

## Boundaries

- **A push to `main` deploys to the live site.** Work on a branch and open a pull request.
- Do not edit `dist/` (build output).
- Keep `public/CNAME` and `public/.nojekyll`; hosting depends on them.
- Do not invent or reword guest reviews, and do not change venue facts, policies or legal text unless asked.
- The enquiry form and Calendly links are live. Do not submit test enquiries or bookings.

## Things that are easy to miss

- **Routes live in two places.** A new route in `src/App.jsx` must also be added to `ROUTES` in `vite.config.js`, or opening its URL directly returns a 404 status.
- **Styles are plain CSS, one file per section.** Use the colours, fonts and sizes in `src/styles/tokens.css`. `!important` is only for third-party widgets (`third-party.css`) and reduced motion. Import new files in `index.css`.
- **Photos need WebP copies.** `Photo.jsx` loads `-800.webp` and `-1600.webp` files, so a JPG without them shows as broken.
- **Photo colours are applied to the WebP copies only.** Change them in `scripts/photo-grades.mjs`, then run `npm run images`. Never edit the original JPGs. The first page tiles have their own straightened copies, set in `scripts/tile-photos.mjs`.
- **The logo opening plays once per visit** (`LogoIntro.jsx`, `utils/intro.js`). Open a new tab to see it again; its timings are repeated in `intro.css`.
- **Repeating animations need the `loop` class** and a parent that gets `is-offscreen` when out of view. That is what pauses them off screen and from the header's pause button (`motifs.css`).
- **Google Analytics loads from `utils/analytics.js`**, not `index.html`, so that the visitor's cookie choice applies to it. It is on until they decline. Do not add tracking elsewhere.
- **Google Translate rewrites text in the page.** Put text that changes inside its own element with a `key`, never as a bare string next to other content, and test after switching language. Use the `notranslate` class for brand names.
- **The Instagram feed loads late and changes height.** Keep it last on the home page, or links to sections below it scroll to the wrong place.
- **Venue facts are repeated.** Capacity, address, parking, catering and similar details appear in components, `src/data/` and the FAQ. When one changes, search `src/` and `index.html` and update every copy.
- **The chat assistant is not an AI model.** `src/data/chatResponses.js` matches keywords as substrings, and the first matching rule wins. Check that a new keyword does not catch unrelated questions (`car` also matches `care`).

## Conventions

- Use function components with a default export, one per file. Hooks and helpers use named exports.
- Read contact details and external links from `siteConfig` in `src/config.js`; do not hardcode them.
- Keep content lists in `src/data/`, separate from the components that render them.
- Reuse `src/components/common/` first: `Modal`, `Photo`, `Reveal`, `SectionHeading`, `SectionLink` (links to home page sections), `VimeoEmbed`, `CountUp` and the alpona artwork.
- Import `m` from `motion/react-m`, not `motion`; `LazyMotion` runs in strict mode.
- Use `useUi()` for the shared pop-up, contact tab and selected event.
- Reference files in `public/` by absolute path, such as `/img/logo.png`.
- Match the existing formatting: 2-space indentation, single quotes, semicolons and trailing commas.
- Give icon-only buttons an `aria-label` and images an `alt`.
