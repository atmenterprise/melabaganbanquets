<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/img/logo-2.png" />
    <img src="public/img/logo.png" alt="Melabagan Banquets logo" width="180" />
  </picture>
</p>

# Melabagan Banquets Website

The website of [Melabagan Banquets](https://www.melabaganbanquets.com), a wedding and banquet hall in Dum Dum, Kolkata. It is a React single-page application built with Vite and hosted on GitHub Pages.

## Features

- **Home page** with venue introduction, features, guest reviews, location map and contact section
- **Photo gallery** with a lightbox, and a **video gallery** with Vimeo players
- **Enquiry form** (Formspree) and **site tour booking** (Calendly)
- **Mela, the chat assistant**, with built-in answers to common questions
- **English, Hindi and Bengali** through Google Translate
- **Instagram feed** through Tagembed
- FAQ, privacy policy and disclaimer pop-ups

## Tech stack

| Purpose | Tool |
| --- | --- |
| UI | React 19, React Router 7 |
| Build | Vite 8 |
| Reviews carousel | Swiper 14 |
| Styling | Plain CSS on top of Bootstrap 3.4.1 (CSS only) |
| Icons | Bootstrap Icons, Boxicons (CDN) |
| Code quality | ESLint 10 |

## Getting started

You need Node.js 22.13 or later (Node 24 is used for deployment, see `.nvmrc`).

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with ESLint |

## Project structure

```text
public/              Files served as they are
  CNAME              Custom domain for GitHub Pages
  css/               Bootstrap 3 stylesheet
  img/               Logos and icons
  img/web/           Web-sized photos used by the site
src/
  components/        Page sections (Navbar, Header, Contact, ChatBox, ...)
  components/common/ Reusable building blocks (Modal, SectionHeading, SectionLink, ...)
  context/           Shared UI state (open pop-up, active contact tab)
  data/              Content: features, gallery, reviews, chat replies
  hooks/             Reusable React hooks
  pages/             Home, PhotoGallery, VideoGallery
  styles/            Stylesheets, loaded in order by index.css
  utils/             Small helpers
  config.js          Contact details and external links
archive/             Original Jekyll site, kept for reference only
```

## Updating content

| To change | Edit |
| --- | --- |
| Phone numbers, email, social and booking links | `src/config.js` |
| Guest reviews | `src/data/reviews.js` |
| Venue features | `src/data/features.js` |
| Photo gallery | `src/data/galleryImages.js` |
| Chat assistant replies | `src/data/chatResponses.js` |
| FAQ, privacy policy, disclaimer | `src/components/*Content.jsx` |

The street address appears in `FindUs.jsx`, `Footer.jsx` and `src/data/chatResponses.js`.

### Adding a gallery photo

Resize photos before adding them, so the page stays fast. On macOS:

```bash
sips -Z 2000 -s format jpeg -s formatOptions 80 photo.jpg --out public/img/web/gallery/17.jpg
```

Then add an entry to `src/data/galleryImages.js`.

### Adding a page

1. Create the page in `src/pages/` and add its route in `src/App.jsx`.
2. Add the path to `ROUTES` in `vite.config.js`. GitHub Pages needs an HTML file for each route, otherwise opening the page directly returns a 404 status.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which lints and builds the site and publishes `dist/` to the `gh-pages` branch.

## Credits

Designed and developed by [Apps That Matter](https://www.appsthatmatter.uk).

## License

Copyright 2024-2026 [Apps That Matter](https://www.appsthatmatter.uk).

Licensed under the [Apache License 2.0](LICENSE). Earlier versions were released by ATM Enterprise under the MIT License; that notice is kept in [NOTICE](NOTICE).
