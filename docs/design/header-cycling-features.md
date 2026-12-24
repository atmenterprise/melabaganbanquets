# Cycling features in the header

## Context

The row under the header photos always shows 8,000+, 500+, Lawn and Temple. You want Lawn and Temple to take turns with the venue's other features, so the row isn't static.

**Your choice:** only the last two places cycle. 8,000+ and 500+ stay, since size and capacity are what people check first.

## Design

Each cycling place has its own list of five, starting with what is there today:

| Third place | Fourth place |
| --- | --- |
| Lawn | Temple |
| Caterers | Decorators |
| Valet Parking | Rooms |
| Security | Wi-Fi |
| Easy Access | Transport |

- **Wording:** Lawn and Temple keep their lines. The others use the short descriptions already in the Features section, under a shorter heading, so no venue facts are added or changed.
- **Left out:** the banquet hall, air conditioning and open lawn, which the row already covers, plus cleaning and toilets, which suit the Features section better. All stay in that section.
- **Motion:** the old item fades up and out as the new one rises in, matching the changing word in the headline. The two places take turns, one changing every 3 seconds, so each item stays for 6 seconds.
- **Steady layout:** each place is always as tall as its longest item, so nothing below it jumps.
- **Pausing:** the row stops while pointed at, when off screen, and with the header's pause button. That button will also stop the changing headline word, so it pauses everything in the header.
- **Reduced motion:** visitors with this setting see Lawn and Temple, without cycling.
- **Phones:** the same, with the two cycling places side by side in the second row.

## Changes

- `docs/design/header-cycling-features.md`: save this plan first, as before.
- `src/data/features.js`: add a `highlight` heading to the eight features used.
- `src/data/facts.js` (new): the two fixed facts and the two cycling lists, which take their descriptions from `features.js` so the text is not repeated.
- `src/components/Facts.jsx`: the cycling places. All items are in the page and only one is visible, so Google Translate never meets text that changes. Reuses `CountUp` for the two figures, and `useInView` and `useReducedMotion` from Motion.
- `src/components/Header.jsx`, `src/components/HeroCollage.jsx`: move the paused setting up to `Header`, so one button controls the photos, headline and row.
- `src/styles/hero.css`: stacked items and their transition.
- `README.md`: add the new list to the "how to update content" table.

## Verification

- `npm run lint` and `npm run build`.
- All ten items appear in turn, one visible in each place at any time, and the lists start again at the end.
- Row height stays the same through a full cycle, at 320 to 1920 px, with no sideways scrolling or cut-off text.
- Stops when pointed at, off screen and with the pause button, then carries on.
- Reduced motion shows Lawn and Temple, unchanging.
- Hindi and Bengali: every item is translated and still fits.
- Text contrast of at least 4.5:1, and the existing browser checks rerun. No form or Calendly submissions.

Nothing is committed or pushed unless you ask.
