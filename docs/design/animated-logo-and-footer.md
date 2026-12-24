# Animated MB logo, moving details and a new footer

## Context

Your feedback on the light redesign (uncommitted on `refreshed_design`):
- Bring back the logo animation. It now plays only on a browser's first visit, so you have probably stopped seeing it.
- Use the animated MB logo in the navigation bar again.
- Add animated designs that suit the website.
- Update the footer.

**Your choices:** opening once per visit; wreath in the opening and footer; alpona drawings, celebration icons, living photos and numbers; an "evening celebration" footer.

The light look, layout, wording and photo colours stay as they are.

## Design

**1. Navigation bar logo**
- The MB logo returns with "Melabagan Banquets" beside it. It is the only logo at the top of the page.
- On load, the ring draws itself, the leaves open, then M and B are written in. It replays on hover or keyboard focus.

**2. Logo opening**
- Same sequence as now: the wreath grows on red, petals fall, golden light crosses the name, and the red opens onto the page.
- New ending: as the wreath moves to the bar, it changes into the MB logo.
- Plays once per visit (each new tab or window), on the home page only. Any tap, scroll or key skips it.

**3. Animated designs**

| Where | Animation |
| --- | --- |
| Header photos | A very slow drift inside each frame, and twinkling fairy lights over the lawn photo. A small pause button stops both |
| Figures | 8,000+, 500+, 4.5, 99% and 100+ count up once when first seen |
| Event cards | Small gold line drawings: conch (weddings), rice bowl and diya (annaprashan), cake with flickering candles (birthdays), stage light (corporate). They draw when seen and move gently on hover |
| Section headings | A short gold alpona line draws itself under each heading |
| Venue, Contact | A faint alpona circle draws itself behind the photo and the form |
| Feature icons, buttons | A small lift on hover |

To keep it elegant and fast:
- Most play once. Only the photo drift, lights and candle flames repeat, and they stop when off screen.
- Drawn with SVG and CSS, using the Motion library already installed. No new packages.
- Everything stays still for visitors who have reduced motion turned on.

**4. Footer: evening celebration**
- Deep maroon, with a string of warm lights across the top that switch on one by one, then twinkle softly.
- **Invitation:** the wreath logo draws itself beside "Let's plan your celebration", with Plan Your Event, Call and WhatsApp buttons.
- **Links:** four tidy columns (Explore, Events, Info & Policies, Get In Touch) with an underline that slides in. The event links open the enquiry form with that event selected.
- **Bottom row:** social icons, copyright, designer credit and a "Back to top" button.
- Every current link, pop-up and address line stays.
- A large, faint alpona replaces the current border. Phones get two columns, with room left for the chat button.

## Changes

- `docs/design/animated-logo-and-footer.md`: save this plan first, as before.
- `src/components/Monogram.jsx`: restore it from the saved outlines, now with its drawing animation.
- `src/components/LogoIntro.jsx`, `src/styles/intro.css`: the change from wreath to MB.
- `src/utils/intro.js`: remember per visit (`sessionStorage`) instead of per browser.
- `src/components/Navbar.jsx`, `src/styles/navbar.css`, `logo.css`: MB logo and replay.
- `src/components/Logo.jsx`: play when scrolled into view (footer); remove the wreath-only version.
- New in `src/components/common/`: `CountUp.jsx`, `EventArt.jsx`, `StringLights.jsx`. `Alpona.jsx` gains the heading line.
- `HeroCollage.jsx`, `Facts.jsx`, `Testimonial.jsx`, `Events.jsx`, `SectionHeading.jsx`, `About.jsx`, with their CSS files.
- `src/components/Footer.jsx`, `src/styles/footer.css`: new footer, reusing `useUi()`, `SectionLink`, `SocialLinks`, `data/events.js` and `siteConfig`.
- `README.md`, `AGENTS.md`, `NOTICE`.

Counting numbers will show their final value to search engines, screen readers and Google Translate, so no figure is ever wrong or missing.

## Verification

- `npm run lint` and `npm run build`.
- Opening frames on desktop and phone, with the wreath landing exactly on the MB logo.
- Opening plays on a new visit; not on refresh, moving between pages, section links or gallery pages; skipping works.
- Only one logo visible at the top of every page.
- Each animation captured part-way and finished. Repeating ones stop off screen and when paused.
- Reduced motion: nothing moves, and all content and figures are visible.
- Footer: every link, pop-up, event link and button, at 320 to 1920 px, with text contrast of at least 4.5:1 and no sideways scrolling.
- Smooth scrolling measured with a phone-speed processor.
- Existing suites rerun, including Hindi and Bengali. No form or Calendly submissions.

Nothing is committed or pushed unless you ask.
