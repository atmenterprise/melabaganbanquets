# Light and elegant redesign

## Context

Your feedback on the current design (uncommitted on `refreshed_design`):
- The MB logo in the bar and the wreath logo in the header repeat each other.
- The site doesn't look modern and should be easier to understand and navigate.
- The header can show more venue photos, edited to match the site.

What I found looking at the full page:
- Whole sections are solid yellow, red or pink, and event cards use four different colours.
- Every heading is heavy, centred and topped with an ornament; feature icons are mixed clip-art.
- Venue photos clash: purple halls, green-tinted lawns, yellow walls.
- Key links are hidden inside menus.

**Your choices:** light and elegant look, one logo in the bar, photo collage header, colour-only photo edits.

## Design

**1. Look**
- **Colour:** white and warm ivory backgrounds. Deep red only for buttons, links and small highlights; thin gold lines; maroon text. The footer is the only dark area.
- **Fonts:** Marcellus, a slim classic serif, for headings (Tiro for Hindi and Bengali). Anek stays for text. The heavy Rozha One is used only in the logo.
- **Layout:** left-aligned headings, no ornaments above them, more white space, 16 px rounded photos and cards, light shadows. Alpona art appears faintly in two places only: contact and footer.

**2. One logo**
- The bar shows the wreath with "Melabagan Banquets" beside it. The large logo leaves the header, and the MB monogram leaves the page.
- MB stays only as the browser tab icon, where a wreath is too fine to read.
- The first-visit opening stays, but ends with the wreath gliding into the bar.

**3. Navigation**
- White bar at all times, slimmer on scroll, with the current section underlined.
- Direct links: **Events, Venue, Features, Gallery** (Photos, Videos), **Reviews, Location**, then language and **Plan Your Event**. Gallery and language are the only menus.
- Phones and tablets: full-screen white menu with the same links, plus Call and WhatsApp.

**4. Header**
- Left: headline with the changing event name, the tagline (back from About), Plan a visit and Call buttons, and the Google rating.
- Right: a rounded mosaic of five real venue photos, each with a small label: stage (`16`), banquet hall (`6`), lawn at night (`4`), floral mandap (`13`), entrance (`14`). Selecting one opens the Photo Gallery.
- Photos appear one after another, with a slight zoom on hover. No slideshow, so no pause button.
- Phones: text first, then photos in a swipeable row.
- The stock bridal photo is removed, so every photo is the venue.
- Below: a slim strip with the four existing facts (8,000+ sq. ft., 500+ guests, lawn, temple), moved from About.

**5. Other sections** (wording and functions unchanged)

| Section | Change |
| --- | --- |
| Events | Four matching white cards: large photo, title, text, "Plan this event" |
| Venue | Photo beside text on white |
| Features | Ivory background, one hall photo, and a simple grid with one set of thin line icons. Still opens the same pop-ups |
| Gallery | Moves after Features; cleaner mosaic |
| Reviews | White cards on ivory, with one row for the three figures |
| Location, Contact | Address card in white; lighter form and tabs |
| Gallery pages | Plain ivory title area instead of the red header and garland |

**6. Photo colours**
- One warm, natural look for all 16 photos: neutral whites, purple and green casts reduced, balanced brightness, slightly softer yellows.
- Applied when the WebP copies are made, so **original JPGs stay untouched** and it can be reversed.
- Watermarks are cropped out where the layout allows. Nothing is retouched. I'll check each photo before and after.

## Changes

- `docs/design/light-elegant-redesign.md`: save this plan first, as before.
- `scripts/photo-grades.mjs` (new): colour settings per photo, used by `scripts/optimize-images.mjs`.
- `src/styles/tokens.css`, `base.css` and each section's CSS file.
- `src/components/`: `Navbar`, `Header`, `Logo` (adds a wreath-only version), `LogoIntro`, `Events`, `About`, `Features`, `Gallery`, `Testimonial`, `FindUs`, `Contact`, `SubpageHeader`, `Footer`; new `HeroCollage` and `Facts`.
- `src/pages/Home.jsx`: Features before Gallery. The Instagram feed stays last.
- `src/data/heroPhotos.js` (collage photos and labels) and `src/data/features.js` (icon names).
- Remove what I added and no longer need: `HeroPhotos.jsx`, `Monogram.jsx`, `Garland.jsx`, the stock photo and the 2000 px copies.
- `package.json` (Marcellus through Fontsource), `README.md`, `AGENTS.md`, `NOTICE`, and `share.jpg` in the new colours.
- Reuse `Photo`, `Reveal`, `SectionHeading`, `SectionLink`, `Modal`, `useCurrentSection` and `utils/intro.js`.

## Verification

- `npm run lint` and `npm run build`.
- Before-and-after sheet of all 16 photos.
- Full-page screenshots at 360, 768, 1024, 1366, 1440 and 1920 px, checked section by section. No sideways scrolling.
- Only one logo visible at the top on every page and screen size.
- Opening frames on desktop and phone, landing exactly on the bar logo; skipping and first-visit rules still work.
- Text contrast of at least 4.5:1.
- Existing suites rerun: 13 feature pop-ups, reviews, chat, contact tabs, event buttons, lightbox, every menu link from home and gallery pages, keyboard use, reduced motion, Hindi and Bengali. No form or Calendly submissions.

Nothing is committed or pushed unless you ask.
