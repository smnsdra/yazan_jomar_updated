# Yazan Jomar Portfolio — Scenes Redesign (v2)

Static HTML/CSS/JS/SVG. No framework, no build step, no PHP changes. GSAP 3.13 + ScrollTrigger are vendored in `js/vendor/` (no CDN). Fonts are self-hosted in `fonts/`.

## Added
- `css/scenes.css` / `js/scenes.js` — the whole scenes layer, loaded last on every page.
- `css/fonts.css` + `fonts/` — Instrument Serif, DM Sans, Amiri, IBM Plex Sans Arabic.
- `img/hero/yazan_standing_cutout.webp` — high-resolution cutout made from `yazan_portrait1.webp` (studio backdrop removed; subject unaltered).

## Scenes
- Home: layered overture (type behind + in front of the cutout, rosette, staff lines that morph staff → strings → wave on scroll, mouse + scroll depth), "A Life Connected to Music" (circle → oud-body image mask morph, rosette → vinyl disc), pinned horizontal "Chapters" passage (stacked on mobile).
- About / Music / Performances / Teaching / Media / Contact: each has its own hero composition (cutout + rosette; vinyl + floating covers; stage beams; photo collage; CRT television; strings + rosette).
- Media uses a CRT frame and film-strip gallery. The on-screen timecode is a design flourish (counts from page load), not synced to video.
- Music: a persistent glass "now playing" dock bound to the real `<audio>/<video>` element (play/pause/seek/time). Existing waveform players react to real audio analysis, as before.

## Motion system
Page transitions = five staff-line wipe; first-visit typewriter loader (once per session, skippable); global fixed staff that morphs with page scroll (real path interpolation); split-text reveals (Arabic is split by whole words only so letters never un-join); mask/clip reveals; layered parallax; magnetic buttons; mood-shifting ambient light per scene.
`prefers-reduced-motion`: no loader, wipe, scrub, pin or parallax; all content visible.

## Not done / by design
- Persistent player *across pages* is not possible on a multi-page static site without turning it into an SPA; the dock persists within the Music page.
- See `CONTENT-AUDIT.md` for corrected items and facts that need your confirmation.

## Verified
Headless Chromium: 7 pages × EN/AR × desktop/mobile = 28 combinations, zero console errors, no horizontal overflow, no broken images, no stuck-hidden elements. Functional: loader, page transition, tabs, audio playback + dock, lightbox + Esc, language toggle (RTL), reduced-motion.
