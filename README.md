# Yazan Jomar Portfolio — Visual Redesign

This package contains the redesigned static portfolio website.

## Run locally
Open `index.html` in a browser, or serve the folder with a local web server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## What changed
- Refined cinematic palette, ambient stage-light layers, and selected glass surfaces.
- Editorial typography and more deliberate spacing/section hierarchy.
- Reworked image carousel presentation with responsive active/neighbor framing.
- Added accessible music-category tabs for taqasim, oud covers, compositions, and collaborations.
- Improved release/player styling while retaining the existing audio playback logic.
- Added subtle musical staff-line ornaments and pointer-responsive movement on desktop.
- Refined responsive layouts, focus states, reduced-motion handling, and navigation glass.
- Updated the header and home intro to use the animated `img/yazan-logo-animated.html` logo.
- Preserved the original page content, bilingual text, assets, contact details, links, and existing features.

## Project pages
`index.html`, `about.html`, `music.html`, `performances.html`, `teaching.html`, `media.html`, `contact.html`.
The HTML pages remain at the project root so their existing URLs continue to work.

## Stylesheets
`css/style.css` contains shared foundations and reusable components. Page-specific styles live in `css/pages/` and are loaded after the shared stylesheet:

- `home.css`
- `about.css`
- `music.css`
- `performances.css`
- `teaching.css`
- `media.css`
- `contact.css`

## JavaScript
`js/main.js` contains shared navigation, language switching, icons, carousel and lightbox utilities, and global interaction behavior. Each page loads its own script from `js/pages/` after the shared file:

- `home.js`
- `about.js`
- `music.js`
- `performances.js`
- `teaching.js`
- `media.js`
- `contact.js`
