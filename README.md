# Vinyl collection

A local, mobile-first vinyl catalogue with 68 editions, bilingual listening notes and offline photo previews. The collection opens on a featured pressing with an interactive sleeve, a position dial and a strip of album covers. The collection, curated shelves and release reader share the original charcoal and copper palette.

## Run locally

Requires Node.js 22.12+ (Node 24 recommended).

```sh
npm ci
npm run dev
```

Open **http://127.0.0.1:5173**. No API keys, database, accounts, or external services are needed to browse the site. Keep the terminal running while using it.

## Production and offline/PWA mode

```sh
npm run build
npm run preview
```

Open **http://127.0.0.1:4173**. On the first online visit, the service worker saves the app, fonts, catalogue, covers and compact photo previews (about 12 MB for the December 2026 catalogue). Full-size gallery photos are fetched when opened; recently viewed originals are retained up to 72 files or 26 MB. An unvisited full-size image falls back to its bundled preview offline. Explicitly loaded remote originals and linked recordings still require a network connection. Install through the browser's installation menu; a footer install control also appears when the browser exposes the installation prompt. Browser support for installation varies. Service workers require localhost or HTTPS; opening `index.html` directly from the filesystem does not work.

The development server intentionally does not register a service worker. Use the production preview for offline testing.

## Controls

- Normal vertical scrolling remains page scrolling. Swipe/scroll horizontally over the crate, use the arrows while focused in the crate, or use the previous/next buttons to change records.
- Click or tap the sleeve or exposed disc to open a release. Select a thumbnail to change the featured pressing or drag the position dial to move through the collection. The sleeve, dial and thumbnail strip support keyboard navigation.
- **All records** opens the grid of matching records. Both views use alphabetical artist and album order. The crate starts at Pink Floyd’s *The Dark Side Of The Moon*, and the grid starts at the first artist. Shuffle picks a different record.
- Use the bookmark on the featured record, in the grid or inside an LP to save it to **Listen later**. The header bookmark opens the ordered list. Move records up or down, pick one at random or remove a record when finished. Opening a record leaves it on the list. The order lives in this browser’s local storage and works offline. If storage is unavailable, the list lasts until the page closes or reloads.
- **Filters** in the header (or `/`) opens search, genre, format and sorting controls.
- **By mood** opens the nine mood groups without automatically opening the filter panel. These are exclusive browsing categories. Three optional editorial routes under **From my shelf** can overlap and have shareable URLs, e.g. `/?shelf=last-tram#from-my-shelf`.
- The first visit uses Ukrainian for a Ukrainian browser locale and English otherwise. The header language switch remembers your choice.
- The pressing gallery and artist archive are separate. The photo viewer keeps navigation visible; pinch to magnify, then drag to pan. A horizontal swipe at fit moves between photos. With keyboard focus in the viewer, +/− zoom and 0 fits the image; Escape closes and returns to the opener. A larger original is offered when a trusted direct asset exists.
- Turntable rotation can be paused. The footer motion setting and the operating system's reduced-motion preference are respected.
- Release URLs such as `/#record-773190` can be bookmarked. Browser back/forward works.

**Notes** opens directly on the sleeve text when one is available. **УКР**, **ČES** and **ENG** switch the text and pressing credits between Ukrainian, Czech and English while leaving the site language unchanged. **Original** opens the scan for this pressing. **Read sleeve notes** in the gallery returns to the text. An omission marked `[…]` indicates print that cannot be read from the available sources.

**Pressing & credits** collects the edition details, session personnel and sources. **While listening** contains optional listening cues, artist background and related links. Releases with only a label or track list have short guides to the printed details. Releases without a verified print source show the collection’s own bilingual notes.

The release’s reading order is **Notes → Photos → Tracks**. The explicit **Back to the collection** button returns to the top without dropping filters or the selected editorial shelf. Escape and browser Back retain their contextual dismissal and history behavior.

The walnut deck and pivoting S-shaped tonearm are separate 3D renders. Press the start/stop button, drag the arm, hold the vinyl to slow it down, or flip the record. Playback is visual only. Some listening notes include a labelled, optional source or listening link. Nothing autoplays or embeds an external player.

### Editing the turntable

The site uses two pre-rendered WebP layers. Blender is optional and only needed to change the 3D model or lighting. Run the following from the repository root with Blender 4.3 to render both transparent layers into `output/turntable/`.

```sh
blender --background --factory-startup --python scripts/render_turntable.py
```

Export the PNGs as `src/deck.webp` and `src/arm.webp` with transparency and the original canvas sizes. Keep the arm pivot at (386, 86) mm on the 460 × 360 mm deck, or update the placement in `src/hardware-polish.css` and the drag coordinates in `src/experience.js` together.

### Reading lyrics

Expand a song under **Tracks** to read its lyrics. Opening the song sends the artist and track title to [LRCLIB](https://lrclib.net/). The reader prefers an album match, preserves line breaks, and keeps results in the current release view only. Coverage varies. If no match is available, a separate link opens a Genius search. Lyrics require a network connection. Other catalogue features still work offline.

## Validation

```sh
npm test
npm run build
```

The Node tests check catalogue integrity, local assets, bilingual notes, tracklists, exclusive mood assignments, navigation, photo gesture math, editorial sources and the PWA cache policy. Run `npm run audit:assets` to validate referenced files and IDs. Run `npm run audit:links` to inventory URLs, or `npm run audit:links -- --check --limit=12 --json` for a bounded network audit. A confirmed 404/410 is distinct from an access denial, temporary failure or unchecked link.

Browser regression checks use Playwright CLI. Start both local servers in separate terminals before running:

```sh
npm run test:browser
```

They cover both languages, every release dialog, mood stations, search, filters, five viewport widths (320–1440 px), navigation, galleries, touch gestures, reduced motion and production offline reload. Screenshots are saved under `output/playwright/`. A Chrome installation is required by the browser checks. Use `npx playwright-cli install-browser` if the CLI reports a missing browser.

## Content and updating

- `vinyl_collection.md`: source catalogue reconciled with the December 2, 2026 Discogs export. This is where the pressing metadata, mood, Ukrainian and English notes, and sources are edited.
- `public/collection.json`: parsed catalogue and tracklists.
- `public/tracklist-supplements.json`: four missing single tracklists obtained from their exact Discogs releases.
- `public/covers/`: local front covers for all 68 editions.
- `public/gallery.json` and `public/gallery/`: local pressing photos and artwork with source URLs. The number of available photographs varies by edition. The build generates compact previews into `dist/thumbs` without altering originals.
- `src/readings/` contains trilingual sleeve texts keyed by release ID. `src/printed-sleeve-data.js` and `src/online-sleeve-data.js` identify the matching photographs or publisher reprints. Keep source paths and language versions together for each pressing.
- `src/editorial-data.js` contains optional bilingual listening notes and vetted media links for the pilot releases, separating album-level narrative from the visible pressing detail. `src/curated-shelf.js` defines editorial routes by stable Discogs ID.

To regenerate metadata after editing the source:

```sh
npm run catalogue
```

Optional maintenance scripts `scripts/upgrade_covers.py` and `scripts/prepare_galleries.py` fetch images from Discogs. They require network access and respect a delay between API requests. They are not needed to build or run the delivered site.

Release information and images come from the supplied catalogue and Discogs contributors. Artwork rights remain with their respective owners. Manrope is bundled locally under the SIL Open Font License (`public/fonts/OFL.txt`).

### Artist archives

The galleries also include licensed archival images across the collection, including artist portraits, live performances, publicity photos and period documents. The “Artist archive” strip opens the full-size viewer with photograph dates, authors, licenses and links to the original Commons file pages. The bundled thumbnails work offline. Full-size local originals are cached only when viewed, with bounded retention.

Dates describe the photograph, not the album. A later venue view or a photograph from another tour stop is labelled as such; exhibitor images that require permission stay at the source. Some images show a different point in the artist's career; they are not presented as recording-session photographs. Releases without a reviewed archival source retain their complete pressing galleries.

The reviewed sources are preserved in `scripts/archive-sources.json`. Run `python3 scripts/prepare_archive.py` to restore any missing local archive assets from that manifest.

### Physical interactions

- Drag the featured sleeve horizontally to change records. The strip below the stage scrolls by touch, mouse drag or trackpad. Longer, faster flicks carry farther through the crate; horizontal wheel and crate-focused arrow navigation still work.
- Album artwork supplies the ambient light color. The light stays still between actions instead of running a background animation.
- As each sleeve settles in the crate, its disc slides out independently. Label photos use reviewed gallery positions from `src/pressing.js`, with cover art as a fallback. Opening a release then carries the sleeve and disc from the crate to the turntable when the source is visible.
- Drag the tonearm left to lower it or right to park it. With keyboard focus, use the arrow keys, Home (park), and End (lower).
- Tap the deck or vinyl to start or stop rotation. The physical motor button also works with the keyboard. Hold the vinyl or press and hold Space to slow it down. Enter toggles rotation.
- Swipe the vinyl sideways to flip sides, or choose a side under Tracks. Select All to see the full running order. Click the sleeve below the deck to inspect the artwork.
- A photo lifts from its preview into the full-size viewer and returns to it when the same frame is visible. Paging slides the next or previous print in the direction of navigation.

All new motion respects the footer motion setting and the operating system's reduced-motion preference. The scene uses native browser animations and CSS transforms, with no WebGL dependency. The added browser regression suite covers the motion-enabled transitions and interactive controls as well as reduced motion.

**Motion release checklist:** Review motion in a real browser, including at least one narrow and one desktop viewport. Inspect the start, middle, and settled states of a cover change and a photo change, not only their final frames. Keep the scene free of inner-edge crops and preserve the physical sleeve/disc interaction when fixing scroll or performance. Recheck paging, Back, touch and keyboard use, and both reduced-motion controls. Don't add motion to reading or scrolling that doesn't explain an action.
