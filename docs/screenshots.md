# Screenshots from the rustyAC repo

Every picture on the site that comes out of the game repo, where it is used, and how to replace it.

**State on 2026-12-11 (task S6):** the hero, the share image's source and the eight gallery pictures are
the D2 captures (rustyAC v1.1.8, after the camera exposure fix): 3840×2160 WebP, `og_burnout.webp`
2400×1260. **S6 Resume 1 (same day):** those ten are the D2 Resume 4 captures (`--lead-in 4`, the
exposure settled), the six slider pictures are the D2 `renderer_core_*_v2` ones (same poses, after the
exposure fix), `web_laguna_full` is the D2 Resume 4 frame and the video's poster is frame 0 of
`rustyac_site_spa_v3.mp4`. Each new source replaced the old one under the old name.

**State on 2026-10-10:** the 2560×1440 recaptures (made with rustyAC v0.23.1) were already in
`assets-src/media/screenshots/` when task 02 ran, so they are **in use**: the six slider pictures
and the share image below are the new ones.

## Inventory

"Largest shown" is the biggest size a visitor can see it at: CSS pixels × 2 for a high-DPI screen.

| Site file | rustyAC source | Used in | Resolution now | Largest shown | Capture at |
|---|---|---|---|---|---|
| `src/assets/screenshots/renderer_core_spa.png` | `docs/port/renderer_core_spa.png` | `src/components/CompareSlider.astro` (homepage, "Spa" tab, the "AC's shaders" half) | 2560×1440 (was 1280×720) | 1120×630 CSS px = 2240×1260 | 2560×1440 |
| `src/assets/screenshots/renderer_core_spa_debug.png` | `docs/port/renderer_core_spa_debug.png` | same slider, "Spa" tab, the "debug view" half | 2560×1440 (was 1280×720) | 2240×1260 | 2560×1440, the same frame as its pair |
| `src/assets/screenshots/renderer_core_monza.png` | `docs/port/renderer_core_monza.png` | same slider, "Monza" tab, "AC's shaders" | 2560×1440 (was 1152×648) | 2240×1260 | 2560×1440 |
| `src/assets/screenshots/renderer_core_monza_debug.png` | `docs/port/renderer_core_monza_debug.png` | same slider, "Monza" tab, "debug view" | 2560×1440 (was 1024×576) | 2240×1260 | 2560×1440, the same frame as its pair |
| `src/assets/screenshots/renderer_core_laguna_seca.png` | `docs/port/renderer_core_laguna_seca.png` | same slider, "Laguna Seca" tab, "AC's shaders" | 2560×1440 (was 1280×720) | 2240×1260 | 2560×1440 |
| `src/assets/screenshots/renderer_core_laguna_seca_debug.png` | `docs/port/renderer_core_laguna_seca_debug.png` | same slider, "Laguna Seca" tab, "debug view" | 2560×1440 (was 1280×720) | 2240×1260 | 2560×1440, the same frame as its pair |
| `src/assets/screenshots/og_burnout.webp` | `assets-src/media/screenshots/og_burnout.webp`, copied as it is (D2 capture; the PNG before it came from `tools/site_media/shots.sh`) | `scripts/make-brand.mjs` → `public/og/rustyac-og.webp` | 2400×1260 | 1200×630 (the share image's fixed size) | 2400×1260 |
| `src/assets/screenshots/renderer_car_burnout.png` | `docs/port/renderer_car_burnout.png` | `scripts/make-brand.mjs`, only as the fallback when `og_burnout.webp` is missing | 1152×648 | not shown while `og_burnout.webp` exists | no recapture needed |

The old Monza pair was two different sizes (1152×648 and 1024×576); the new pair matches.

### Made from a screenshot

| Site file | Made from | By | Used in | Resolution |
|---|---|---|---|---|
| `public/og/rustyac-og.webp` | `og_burnout.webp` + `src/assets/logo-mark.png` + the wordmark | `npm run og` (`scripts/make-brand.mjs`) | `src/layouts/Base.astro`: `og:image` and `twitter:image` on every page | 1200×630, 129 KB |
| `dist/_astro/renderer_core_*.avif` and `.webp` | the six slider pictures | `astro build` (`astro:assets`, `<Picture>` in `CompareSlider.astro`) | the `srcset` of the slider | 640, 960, 1280, 1920 and 2560 wide, AVIF with a WebP fallback |

### Stored as WebP (task 04)

The hero and gallery pictures are stored in `src/assets/screenshots/` as **WebP at quality 92**, not
PNG, at most 2560 px wide (about 0.6 to 1.1 MB each). `node scripts/use-screenshots.mjs --webp` makes
them from the 3840×2160 `assets-src/media/screenshots/*.webp` and leaves the PNGs and the share image
alone.

| Site file | Source | Used in |
|---|---|---|
| `hero_burnout.webp` | `assets-src/media/screenshots/hero_burnout.webp` | `/download` (beside the button, and its share image) |
| `gallery_f2004_spa_chase.webp` | `gallery_f2004_spa_chase.webp` | `/how-it-works` |
| `gallery_f2004_cockpit.webp` | `gallery_f2004_cockpit.webp` | `/how-it-works` |
| `gallery_f2004_spa_trackside.webp` | `gallery_f2004_spa_trackside.webp` | `/how-it-works` share image; cover of a devlog draft |
| `gallery_488_gt3_laguna_seca.webp` | `gallery_488_gt3_laguna_seca.webp` (a pack of AI cars) | `/compatibility` |
| `gallery_heavy_clouds.webp`, `gallery_night_lights.webp` (dusk) | the sources of the same name | covers of devlog drafts (not built while they are drafts) |
| `gallery_crash_damage.webp`, `gallery_f40_monza.webp` | the sources of the same name | not used yet |
| `web_spa.webp` | rustyAC `docs/port/web_spa.png` (1024×576; the copy in `assets-src/screenshots/`) | cover of a devlog draft |
| `video_spa_poster.webp` | rustyAC `ignored/video/readme/rustyac_site_spa_v3_frame0.png` (frame 0 of the video: three GT3s under the bridge before Eau Rouge; bigger at 390 px than the `_tv` frame's pack at Raidillon), WebP q82 through sharp, 1920×1080 | the homepage video's poster |
| `web_laguna_full.webp` | `assets-src/screenshots/web_laguna_full.png` (1280×720): the browser build (D2 Resume 4, rustyAC's `web_laguna_full_v3.png`) in Full mode with the install's files, the F2004 at Laguna Seca, taken by headless Chrome 20 s into the drive | `/play` |

Pages show them through `src/components/ImageFigure.astro` (AVIF and WebP at 640 to 2560 px wide,
lazy). The build deletes the source files from `dist/` when no page links to them.

### Captured but not on the site yet (written in task 02; see the table above for what task 04 uses)

These are in `assets-src/media/screenshots/` and nothing uses them (no page for them exists yet;
task 04): `hero_burnout.png` and the eight `gallery_*.png` (`gallery_488_gt3_laguna_seca`,
`gallery_crash_damage`, `gallery_f2004_cockpit`, `gallery_f2004_spa_chase`,
`gallery_f2004_spa_trackside`, `gallery_f40_monza`, `gallery_heavy_clouds`, `gallery_night_lights`),
all 2560×1440. When a page shows one full-width, 2560×1440 is the right size.

`assets-src/screenshots/` still holds the 31 older, smaller copies of `docs/port/*.png` (960×540 up
to 1280×720). The site does not read that folder.

**How each picture was captured:** `assets-src/media/README.md` lists the exact `rustyac.exe` command
for every October file (car, track, time, camera, size); the ten D2 captures that replaced the hero, the
share image's source and the gallery are in rustyAC's `docs/media/README.md`, "The site's new pictures". In the
rustyAC repo the script that runs them all is `tools/site_media/shots.sh`, and the write-up is
`docs/site_media.md`.

## How the site handles the big files

- **Slider:** `astro:assets` makes each picture 640, 960, 1280, 1920 and 2560 px wide, in AVIF and
  WebP. `sizes` tells the browser the slider is 1120 px wide on a desktop and the window width minus
  the gutters below that, so a normal laptop downloads the 1280 one (about 70 KB), a high-DPI laptop
  the 2560 one (about 280 KB) and a phone the 640 or 1280 one. Checked in headless Chromium at 1×, 2×
  and on a 390 px phone.
- **Share image:** `scripts/make-brand.mjs` uses `src/assets/screenshots/og_burnout.webp` when it
  exists and falls back to `renderer_car_burnout.png`. The two layouts differ: with `og_burnout.webp`
  (car on the left, calm tarmac below) the logo and wordmark sit along the bottom; with the old
  picture they sit on the left.
- **The 2560×1440 PNG sources are not deployed.** Astro copies them into `dist/_astro/`; a small step
  in `astro.config.mjs` deletes the ones no page links to (29.8 MB), so `dist/` stays about 13 MB.

## How to swap them in

1. Put the new files in `assets-src/media/screenshots/` with the names from the table
   (`renderer_core_spa.png`, `renderer_core_spa_debug.png`, the two Monza and two Laguna Seca ones,
   `og_burnout.webp`).
2. Run `npm run screenshots`. It copies those seven into `src/assets/screenshots/` under the same
   names, warns if a before/after pair has two different sizes, and remakes
   `public/og/rustyac-og.webp`.
   - By hand it is the same thing: copy the files over the ones in `src/assets/screenshots/`, then
     `npm run og`.
   - From another folder: `node scripts/use-screenshots.mjs <folder>`.
3. Run `npm run build`. The first build after new pictures takes about 35 s longer (AVIF encoding);
   later builds reuse the cache.
4. Look at the slider on the homepage (all three tabs) and at `public/og/rustyac-og.webp`, then
   commit `src/assets/screenshots/` and `public/og/rustyac-og.webp`.

Rules for a recapture:
- A slider pair must be the **same frame at the same size** (the debug view and AC's renderer of one
  moment), 16:9.
- `og_burnout.webp` is 2400×1260 with the bottom 30% calm, because the wordmark goes there.
- New pictures that are not in the list (a new gallery, a hero) are not copied by the script: add
  them to the `USED` list in `scripts/use-screenshots.mjs` when a page starts using them.
