# Melabagan Banquets redesign

## Context

The customer wants a refreshed site that makes visitors excited to book their event, stays recognisably Indian, and no longer has the video on the first page. All current functionality stays.

Problems with the current site:
- The first screen depends on an autoplaying Vimeo video.
- The dark maroon theme hides the venue's bright flower decor.
- 19 stylesheets sit on top of Bootstrap 3 and fight each other with about 1,700 lines containing `!important`.
- Photos are 0.4 to 1.7 MB each, which is slow on mobile data.
- Non-wedding events only appear as four small text items.

**Decisions made**
- Look: Bengali celebration
- Logo: redraw the existing wreath, animated
- Engagement video: off the home page, stays in the Video Gallery
- Events: showcase all four groups, with wording taken from the existing site

## Design

| Element | Choice |
| --- | --- |
| Colours | Sindoor red (main), shola white (background), marigold (accent), leaf green (small details), deep maroon (text and footer) |
| Heading font | Rozha One (Latin and Hindi), with Tiro Bangla for Bengali |
| Body font | Anek Latin, Anek Devanagari and Anek Bangla: one family covering all three site languages |
| Motifs | Alpona line art (lotus, conch, fish, paddy) as section borders and backgrounds; marigold garland across the hero |
| Motion | Alpona lines draw in, garlands sway gently, photos reveal on scroll; all off under `prefers-reduced-motion` |

Fonts are self-hosted through Fontsource, replacing the Google Fonts link.

**Logo.** Rebuild the two leaf branches as SVG, keeping the wreath silhouette from `public/img/logo.png`, with new lettering.
- On page load the branches grow, the leaves open, then the name appears. It plays once per visit; hovering the navbar logo replays a short version.
- Variants: full wreath (hero, footer), compact mark with the name beside it (navbar), light and dark versions, and a new favicon.
- Old watermarks inside the photos stay. The home page uses crops that avoid them where possible.

## Home page

1. **Navbar:** animated logo, same links, language menu and "Plan Your Event" button.
2. **Hero (no video):** the flower-decked stage photo (`16.jpg`) beside a sindoor red panel with the logo, venue name, rotating event word, 4.5 rating, Call and Schedule a Visit buttons, and social links.
3. **Events (new):** Weddings & Receptions, Annaprashan & Thread Ceremonies, Birthdays & Anniversaries, Corporate Events. Each has a photo, existing copy and a "Plan this event" button that opens the enquiry form with that event selected.
4. **About:** existing story, with 8,000+ sq. ft., 500+ guests, lawn and temple shown large.
5. **Gallery:** photo mosaic linking to the photo and video galleries.
6. **Features:** all 13, same detail pop-up.
7. **Reviews:** same metrics, carousel, review pop-up and Google links.
8. **Location, Contact, Instagram feed:** same map, quick-contact cards, enquiry/site tour tabs and widget. The feed comes last because it loads late and would shift the sections below it.
9. **Footer:** same links and policies.

The photo gallery, video gallery, pop-ups and Mela chat get the same look. On mobile, a slim bottom bar offers Call, WhatsApp and Book a visit, placed so it doesn't cover the chat button.

**One addition to the enquiry form:** optional event type, preferred date and guest count. It still posts to the same Formspree address, and the existing required fields don't change.

## Technical approach

**Libraries**
- Add `motion` (animation), `yet-another-react-lightbox` (swipe, keyboard and captions in the photo gallery) and the Fontsource packages.
- Keep React, React Router, Swiper and Bootstrap Icons.
- Remove Bootstrap 3 (`public/css/bootstrap.min.css`) and the Boxicons CDN link, moving those icons to Bootstrap Icons.

**Styles.** Replace the files in `src/styles/` with `tokens.css`, `base.css` and one small file per section, without `!important` except to override third-party widgets. `index.css` stays the entry point.

**New files**
- `src/components/Logo.jsx`: SVG logo and animation
- `src/components/Events.jsx` and `src/data/events.js`
- `src/components/MobileActionBar.jsx`
- `src/components/common/`: `Alpona.jsx`, `Garland.jsx`, `Reveal.jsx`, `Photo.jsx` (responsive images)
- `scripts/optimize-images.mjs`: one-off script using `sharp` (dev dependency) to make WebP copies at about 800 and 1600 px; originals stay

**Rewritten markup, same behaviour:** everything in `src/components/` and `src/pages/`.

**Reused as they are:** `useUi`/`UiProvider` (plus a selected event type), `useBodyScrollLock`, `useEscapeKey`, `scrollToElement`, `SectionLink`, `VimeoEmbed`, `siteConfig`, the files in `src/data/`, and the GitHub Pages route plugin in `vite.config.js`. Section ids stay the same so existing links work.

**Translation safety.** Google Translate rewrites page text, which can break React updates. Animated text stays in whole words, and changing text gets its own keyed element.

**Also update:** `index.html` (fonts, favicon, social sharing tags), `README.md` and `AGENTS.md` (new structure; both still mention the deleted `archive/` folder).

## Order of work

1. Save this plan in the repository as `docs/design/website-redesign.md`, before any other change
2. Colours, fonts, base styles, optimised images
3. Logo and motifs
4. Navbar, hero, events
5. Remaining home sections and footer
6. Gallery pages, pop-ups, chat, mobile bar
7. Remove old CSS and unused files, update docs, full check

## Verification

- `npm run lint` and `npm run build`, run in parallel.
- In a browser at 360, 768 and 1440 px on `/`, `/photogallery` and `/videogallery`: no sideways scrolling, no console errors, no video on the home page.
- Every function in turn: nav links from home and subpages, language switch to Hindi and Bengali followed by using the chat and pop-ups, all 13 feature pop-ups, review carousel and pop-up, lightbox, both contact tabs, event button preselecting the form, all chat quick actions, FAQ/privacy/disclaimer, Instagram feed, map.
- Check the form's fields and address **without submitting it**, and don't book on Calendly; both are live.
- Keyboard-only use, reduced motion, and text contrast.
- Preview the build and open the gallery URLs directly.

## To confirm with the customer

These don't block the work; existing wording stays until they answer.
- The "99% Guest Satisfaction" and "100+ Successful Events" figures: is there a source?
- Capacity: the site says 500+ guests, while a search summary of the venue's WedMeGood listing gives about 400 seated and 500 standing.
- `7.jpg` shows a child's photo and name on the welcome boards. The home page will use a crop without them; should the full photo stay in the gallery?

Nothing is committed or pushed unless you ask. Pushing to `main` would publish the site.
