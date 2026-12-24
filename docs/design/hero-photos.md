# First page photos

## Context

The redesign is built on `refreshed_design` (uncommitted). You asked for the best photos on the site and chose:
- **Where:** the first page's main photo only. Event cards, other sections and the Photo Gallery page stay as they are.
- **Source:** the venue's own photos, plus free-licence stock for mood shots.
- **People:** details only, no recognisable faces.

Today the first page shows one photo, the flower-decked stage (`16.jpg`). It is the strongest venue shot, but on its own it shows neither the lawn nor the feeling of a celebration.

## Approach

Replace the single photo with **three that slowly fade into each other**. Still photos only, no video.

| Order | Photo | Why |
| --- | --- | --- |
| 1 | Venue stage, `16.jpg` | Real, bright, no watermark; matches the red panel. Always loads first |
| 2 | Stock close-up: mehndi hands with marigolds | Adds emotion and a festive Indian feel; no faces |
| 3 | Venue lawn at night, `4.jpg` | Shows the fairy lights and drapes; faint watermark is cropped out |

Venue photos considered and rejected:
- `7.jpg`: spectacular, but shows a child's photo and name, plus a watermark
- `14.jpg`: vivid, but has a worn carpet and a man seated in the background, and it already fronts the Annaprashan card
- `13.jpg`: large watermark, and already on the Weddings card

**Stock shortlist.** I have only read the descriptions so far. I'll view them all and try the best ones in the actual layout before choosing.
1. [Henna and marigold flowers, Rejaul Karim](https://unsplash.com/photos/couple-holding-hands-with-henna-and-marigold-flowers-N1KLW-J5IsY) (Unsplash), the likely favourite
2. [Intricate henna designs, Sumit Bhatia](https://unsplash.com/photos/couple-holding-hands-with-intricate-henna-designs-K2JtyCVdeuQ) (Unsplash)
3. [Indian wedding couple holding hands](https://www.pexels.com/photo/indian-wedding-couple-holding-hands-close-up-31965606/) (Pexels)
4. [Brass lamp with marigold garland](https://www.pexels.com/photo/traditional-diwali-oil-lamp-with-marigold-garland-35174449/) (Pexels)

It must be free to use commercially (not the paid Unsplash+), at least 2000 px wide, without faces or logos, and warm enough to sit beside the red panel. If none qualifies, I'll use two venue photos rather than a weak stock one.

**Keeping it honest.** The stock photo gets no caption or alt text suggesting it was taken at the venue, and it stays out of the Photo Gallery.

## Changes

- `docs/design/hero-photos.md`: save this plan there first, as with the last one.
- `public/img/web/hero/`: the chosen stock photo, resized to 2000 px, with WebP copies from the existing `npm run images`.
- `src/data/heroPhotos.js` (new): the three photos with alt text and crop position.
- `src/components/HeroPhotos.jsx` (new): the fade, reusing `src/components/common/Photo.jsx`.
  - Changes every 6 seconds, with a small pause button.
  - Photos 2 and 3 load only after the first one, so the page opens as fast as now.
  - With `prefers-reduced-motion`, only the first photo shows.
- `src/components/Header.jsx` and `src/styles/hero.css`: use the new component.
- `NOTICE`: record the stock photo's author, link and licence.
- `README.md`: add "First page photos" to the content table.

## Verification

- `npm run lint` and `npm run build`.
- Screenshots of each photo at 360, 768, 1366 and 1440 px: subject well framed, no watermark or face visible, garland still readable on top.
- The fade runs, pause works by mouse and keyboard, and reduced motion shows one still photo.
- The first photo is the only hero photo requested before the page finishes loading.
- No sideways scrolling, and the rest of the page is unchanged.
- I'll show you the final three photos at the end.

Nothing is committed or pushed unless you ask.
