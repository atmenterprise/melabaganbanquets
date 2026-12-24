# Header, navigation bar and logo opening

## Context

Your feedback on the redesign (still uncommitted on `refreshed_design`):
- The header and navigation bar don't look modern.
- The M in the navigation logo isn't the right one.
- The logo animation is liked, but it doesn't make enough impact on first-time visitors.

What causes this today:
- The hero logo is about 190 px wide, under a headline that dominates it.
- The red/photo split and solid white bar feel dated, and the first screen holds too much: logo, headline, tagline, two buttons, rating and four social icons.
- The brand name appears twice, side by side, in the bar and in the hero.

**Your choices:** full-screen photo, full-screen logo opening, MB script monogram, and a bar that is clear at first and solid on scroll.

## Design

**1. MB monogram.** Redraw the round MB watermark seen on venue photos such as `5.jpg`: flowing script M and B, thin ring, leaf sprig.
- Letter shapes come from an open-licence script font, converted to vector outlines so no extra font loads. I'll compare a few against the watermark and use the closest.
- Used in the navigation bar and the browser icon. The full wreath stays the main logo.

**2. Navigation bar**

| | At the top | After scrolling |
| --- | --- | --- |
| Background | Clear, over the photo or the gallery page's red header | Slim solid shola white with a soft shadow |
| Logo | White monogram only, as the hero shows the name | Red monogram with the name beside it |
| Links | White | Maroon, with a marigold underline for the current section |

- Fewer top-level items, and every existing link stays:
  - **Events**
  - **Venue:** About Us, Features, Location
  - **Gallery:** Photo Gallery, Video Gallery, Guest Reviews
  - Language, then the **Plan Your Event** button
  - Home is the logo, and is also listed in the phone menu
- Phone and tablet: full-screen red menu with large links, alpona art, and call and WhatsApp buttons.

**3. Full-screen hero**
- Photos fill the screen behind the bar, with a maroon shade on the left so white text stays readable.
- Content, lower left: wreath logo at about 340 px (220 px on phones), "Timeless memories for your perfect *Wedding*", the two buttons, and the rating linked to Google reviews.
- Moved out: the tagline goes to the About section, and social icons stay in the footer.
- The garland leaves the hero because it would sit behind the menu links. It stays on the gallery pages, below the bar.
- **Photo 2 changes.** The tall mehndi photo would be cropped too tightly at full width. I'd use the landscape [bridal hands on maroon velvet](https://www.pexels.com/photo/person-wearing-gold-and-red-bracelets-4566971/) from the earlier comparison: the hands sit on the right, leaving room for text. I'll check its licence and update `NOTICE`.

**4. Logo opening, first visit only (about 2.5 seconds)**
1. Sindoor red screen; a faint alpona starts drawing.
2. The wreath grows large in the centre, leaves open, and the name appears.
3. Marigold petals drift down and a golden shimmer crosses the name.
4. The red opens in a circle to reveal the photo, while the logo glides to its place in the hero.

- Any tap, scroll or key skips it. The page loads underneath, so it adds no loading time.
- Remembered in the browser, so returning visitors don't see it; for them the hero logo plays its current short animation once per visit.
- Not shown on gallery pages, on links to a section such as `/#contact`, or with reduced motion.

## Changes

- `docs/design/header-and-logo.md`: save this plan first, as before.
- `src/components/Monogram.jsx` (new) and `src/components/LogoIntro.jsx` (new).
- `src/components/Logo.jsx`: keep the wreath and its animation, remove the compact M version.
- `src/components/Navbar.jsx`: new structure and scroll state. Reuse `NavDropdown`, the language functions, `SectionLink`, `useBodyScrollLock` and `useEscapeKey`.
- `src/components/Header.jsx`, `HeroPhotos.jsx`, `src/data/heroPhotos.js`: full-screen layout and new photo 2.
- `src/components/About.jsx`: add the tagline.
- `src/styles/`: `navbar.css`, `hero.css`, `logo.css`, new `intro.css`; `base.css` so pages start behind the bar.
- `scripts/optimize-images.mjs` and `Photo.jsx`: add a 2400 px copy for hero photos so they stay sharp on large screens.
- `public/img/`: new `favicon.png` and `apple-touch-icon.png`; remove the unused `bridal-mehndi` files.
- `README.md`, `AGENTS.md`, `NOTICE`.

## Verification

- `npm run lint` and `npm run build`.
- Frame-by-frame screenshots of the opening on desktop and phone, including the logo landing exactly in place.
- The opening shows on a first visit only, and is skipped by tap, scroll and key, on `/#contact`, on gallery pages and with reduced motion.
- Bar at the top and scrolled, on all three pages, at 360, 768, 1024, 1366, 1440 and 1920 px. No sideways scrolling.
- Text contrast of at least 4.5:1 over all three photos, for the menu and hero text.
- Every menu link lands in the right place from home and gallery pages; menus work by keyboard; Hindi and Bengali still fit the bar.
- Existing checks rerun: event buttons, pop-ups, chat, contact tabs, photo pause button. No form or Calendly submissions.

Nothing is committed or pushed unless you ask.
