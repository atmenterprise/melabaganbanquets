# AGENTS.md

Guidance for coding agents. See [README.md](README.md) for the project structure, tech stack, and how to update content or add gallery photos.

This is the public website of a real wedding venue: a React 19 single-page app in plain JavaScript (no TypeScript), built with Vite and hosted on GitHub Pages. It has no backend.

## Commands

```bash
npm install       # needs Node 22.13 or later; .nvmrc has the deployment version
npm run dev
npm run lint
npm run build
```

There is no test suite. Before finishing a change, run `npm run lint` and `npm run build`, as the deployment does. For visual changes, also check the page in a browser at mobile and desktop widths.

## Boundaries

- **A push to `main` deploys to the live site.** Work on a branch and open a pull request.
- Do not edit `archive/` (the old Jekyll site, reference only) or `dist/` (build output).
- Keep `public/CNAME` and `public/.nojekyll`; hosting depends on them.
- Do not invent or reword guest reviews, and do not change venue facts, policies or legal text unless asked.
- The enquiry form and Calendly links are live. Do not submit test enquiries or bookings.

## Things that are easy to miss

- **Routes live in two places.** A new route in `src/App.jsx` must also be added to `ROUTES` in `vite.config.js`, or opening its URL directly returns a 404 status.
- **Stylesheet order matters.** `src/styles/index.css` imports files in order, and `overrides.css` comes last. The CSS uses `!important` heavily, so if a rule has no effect, search `src/styles/` for the selector before adding another override. New stylesheets must be imported in `index.css`, before `overrides.css`.
- **Bootstrap is version 3.4.1, CSS only.** Use its v3 class names. There is no Bootstrap JavaScript or jQuery, so interactive behaviour belongs in React.
- **Venue facts are repeated.** Capacity, address, parking, catering and similar details appear in components, `src/data/` and the FAQ. When one changes, search `src/` and `index.html` and update every copy.
- **The chat assistant is not an AI model.** `src/data/chatResponses.js` matches keywords as substrings, and the first matching rule wins. Check that a new keyword does not catch unrelated questions (`car` also matches `care`).

## Conventions

- Use function components with a default export, one per file. Hooks and helpers use named exports.
- Read contact details and external links from `siteConfig` in `src/config.js`; do not hardcode them.
- Keep content lists in `src/data/`, separate from the components that render them.
- Reuse `src/components/common/` first: `Modal`, `SectionHeading`, `SectionLink` (links to home page sections) and `VimeoEmbed`.
- Use `useUi()` for the shared pop-up and contact tab state.
- Reference files in `public/` by absolute path, such as `/img/logo.png`. Resize photos before adding them to `public/img/web/`.
- Match the existing formatting: 2-space indentation, single quotes, semicolons and trailing commas.
- Give icon-only buttons an `aria-label` and images an `alt`.
