<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/img/logo-2.png" />
    <img src="public/img/logo.png" alt="Melabagan Banquets logo" width="180" />
  </picture>
</p>

# Melabagan Banquets Website

The website of [Melabagan Banquets](https://www.melabaganbanquets.com), a wedding and banquet hall in Dum Dum, Kolkata. It is a React single-page application built with Vite and hosted on GitHub Pages.

## Features

- **Home page** with events, venue introduction, features, guest reviews, location map, contact section and Instagram feed
- **Animated logo** with a full-screen opening once per visit, a small logo wreath in the navigation bar whose gold leaves turn red as the page is scrolled, and animated alpona artwork, event drawings and string lights, drawn as SVG
- **Photo gallery** grouped and filtered by event, with a full-screen viewer, and a **video gallery** with filters and Vimeo players
- **Enquiry form** (Formspree) and **site tour booking** (Calendly)
- **Mela, the chat assistant**, with built-in answers to common questions
- **English, Hindi and Bengali** through Google Translate
- **Instagram feed** through Tagembed
- **FAQ, privacy policy and disclaimer** pages

## Tech stack

| Purpose | Tool |
| --- | --- |
| UI | React 19, React Router 7 |
| Build | Vite 8 |
| Animation | Motion 15 and CSS |
| Reviews carousel | Swiper 14 |
| Photo viewer | Yet Another React Lightbox 3 |
| Styling | Plain CSS with shared variables |
| Fonts | Marcellus, Tiro and Anek, with Rozha One for the logo, self-hosted through Fontsource |
| Icons | Bootstrap Icons |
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
| `npm run images` | Create the WebP copies of the photos, with their colour settings |

## Project structure

```text
public/              Files served as they are
  CNAME              Custom domain for GitHub Pages
  img/               Logos
  img/web/           Photos (JPG originals and their WebP copies)
scripts/             Image optimisation and photo colours
docs/design/         Design plans
src/
  components/        Page sections (Navbar, Header, HeroCollage, Logo, Events, ...)
  components/common/ Reusable building blocks (Modal, Photo, Alpona, SectionLink, ...)
  context/           Shared UI state (open pop-up, contact tab, selected event)
  data/              Content: events, features, gallery, reviews, chat replies
  hooks/             Reusable React hooks
  pages/             Home, PhotoGallery, VideoGallery, Faqs, Privacy, Disclaimer
  styles/            tokens.css (colours, fonts), base.css and one file per section
  utils/             Small helpers
  config.js          Contact details and external links
```

## Updating content

| To change | Edit |
| --- | --- |
| Phone numbers, email, social and booking links | `src/config.js` |
| Guest reviews | `src/data/reviews.js` |
| First page photos | `src/data/heroPhotos.js` (each tile changes between its photos) |
| Facts and features under them | `src/data/facts.js` |
| Events on the home page and in the enquiry form | `src/data/events.js` |
| Venue features | `src/data/features.js` |
| Photo gallery | `src/data/galleryImages.js` |
| Video gallery | `src/data/videos.js` |
| Chat assistant replies | `src/data/chatResponses.js` |
| FAQ, privacy policy, disclaimer | `src/pages/Faqs.jsx`, `Privacy.jsx` and `Disclaimer.jsx` (update the date on the last two) |

The street address appears in `FindUs.jsx`, `Footer.jsx` and `src/data/chatResponses.js`.

### Adding a gallery photo

Resize photos before adding them, so the page stays fast. On macOS:

```bash
sips -Z 2000 -s format jpeg -s formatOptions 80 photo.jpg --out public/img/web/gallery/27.jpg
```

Run `npm run images` to create the WebP copies, then add an entry to `src/data/galleryImages.js` with the events it suits.

### Changing a first page tile photo

The tiles use their own copies, cropped around the subject, straightened and colour corrected. Add the photo's settings to `scripts/tile-photos.mjs`, run `npm run images`, then list it in `src/data/heroPhotos.js` as `/img/web/tiles/<number>.jpg`.

### Photo colours and crops

`npm run images` also gives the WebP copies one warm, consistent look. The settings for each photo are in `scripts/photo-grades.mjs`; the original JPGs are never changed. To straighten a tilted photo, set `turn` there. To crop out a watermark or date stamp everywhere, set `crop`; to do it in one place only, use the `position` and `zoom` props of `Photo.jsx`.

### Seeing the logo opening again

It plays once per visit, on the home page. Open the site in a new tab, or delete `melabagan-intro-played` from session storage.

### Leads in Google Analytics

`src/utils/analytics.js` sends an event for each lead, unless the visitor has declined analytics cookies:

| Event | When |
| --- | --- |
| `generate_lead` | The enquiry form is sent |
| `visit_booked` | A visit is booked in the calendar on the page |
| `call_click`, `whatsapp_click`, `email_click`, `booking_click` | A contact link is clicked |

To count them as conversions, mark them as key events in the Google Analytics property.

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
