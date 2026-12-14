# Content Audit — Yazan Jomar (يزن جومر)

Sources of truth used, in order: the brief (artist name/identity), the project's own data files, media metadata and file names, then existing page copy.
Nothing was invented. Where facts conflict or cannot be verified from the supplied material, the original text was **kept** and is listed below for you to confirm.

## A. Corrected (clear errors)
| # | Where | Issue | Fix |
|---|---|---|---|
| 1 | `js/pages/media.js` | The Sabah El Nour gallery referenced `IMG_2582.webp` and `IMG_2584.webp`, which are not in `img/sabah/` (two broken images / empty slides). | Removed the two dead references (gallery now shows the 11 photos that exist). |
| 2 | `media.html` (Arabic) | "Tele Liban" was left in Latin letters inside the Arabic text; "MTV Lebanon" had no Arabic form. | Arabic now reads «تلفزيون لبنان» and «إم تي في لبنان». English unchanged. |
| 3 | Typography | Site used Cormorant Garamond; the Visual Identity specifies Instrument Serif · DM Sans · Amiri · IBM Plex Sans Arabic. | Switched to the identity fonts, self-hosted in `/fonts` (no third-party request). |
| 4 | Colour | Off-palette values (#C6A878 champagne, #DFBD7C, #C49A54, #F2EEE5 …) had crept into CSS/SVG. | Mapped to the official palette (Amber #D9933B / Ivory #E4E8EB). Burgundy is no longer a visible background tint. |
| 5 | Headings | Inner pages had no `<h1>`. | Each page now has one semantic `<h1>`. |

Name spelling checked everywhere: **Yazan Jomar — يزن جومر** (consistent). Email, phone, location, social links unchanged.

## B. Needs your confirmation (left exactly as supplied)
1. **Venue of the featured taqasim video.** `music.html` captions it "Lebanese University, Beirut", but the file is `media/video/aub-taqasim.mp4`, the photo folder is `img/aub/`, and the performance list has "AUB Oriental Concert". Lebanese University and AUB are different institutions. One of these is wrong.
2. **Role on Sabah El Nour.** About → Experience says "Music Presenter and Musical Contributor (2020–2022)"; the Media page says he took part "as a musician, accompanying Sarah Al-Hakawati on oud". "Presenter" and "musician" are different roles. Also confirm the 2020–2022 dates.
3. **"Easter Orchestra"** (Syrian Official Orchestra & Easter Orchestra, 2016–2018). Spelling/identity of the second ensemble could not be verified (Arabic: «أوركسترا إيستر»).
4. **Performance entries**: Riyadh Season 2025 (with Bissan Ismail, role Band Leader), Dubai 2024 (with "Soul Artist"), Sharjah University 2024, Ehden Concert (with Shadi Jamil). Names, years and roles are unverifiable from the files. Several entries (Ehden, AUB, Universal Cultural Day, Hersh Beirut, Baalbeck, Nabad Band) have no date.
5. **Recording collaborations** (Hussein Al Jassmi, Fadel Shaker, Adam ×2, Badr Hakim, Rabeh Saqer) all state "Role: Oud Player". Please confirm each credit and that the YouTube links point to the right recordings.
6. **Composition credits** for «يطول عمرك أم زياد» and «عم فكر فل عم فكر ضل» ("contributed to the composition and arrangement"), lyricists (Mona Al-Sheikh Ibrahim, Rami Koussa), and the film *What Is Buried Must Remain* (2022). The Arabic title «ما دُفن يجب أن يبقى» is a translation of an English title; confirm the film's official Arabic title.
7. **Education.** "Alaraby Institute" (2016–2018) vs "Al Araby TV": confirm these are unrelated. Confirm "Higher Institute of Music" 2014–2015 and "B.S. Banking & Insurance, Damascus University" 2012–2018.
8. **Teaching list vs. About text.** Al Sama role includes **guitar**; About text and instrument list mention oud, piano, buzuq and theory only.
9. **Contact form** still opens the visitor's mail app (`mailto:`) because `FORM_ENDPOINT` in `js/pages/contact.js` is empty. The success message therefore appears even though nothing has been sent to a server. Fill that constant with your form endpoint to make it a real submission.

## C. Not changed
Biography wording, education/experience entries, Arabic/English translations, media captions, and all dates were preserved as supplied except where listed in section A.

## Restructure notes (9-page navigation)
- Pages: index, about, studio-recordings, compositions, listen, live-performances, education, tv-shows, contact.
  `music.html`, `performances.html`, `teaching.html`, `media.html` are now small redirect stubs to `listen`, `live-performances`, `education`, `tv-shows`.
- Shared data: `js/data.js` (PERF events used by Home "Music Around the World" and Live Performances; TEACH_VIDEOS for Education).
  - To add photos/videos/description to an event: fill `photos`, `videos`, `dEn`/`dAr` of that event. The "Photos & video" toggle appears automatically.
  - To add a teaching video: push `{src|yt, en, ar, cat, dEn, dAr, poster}` into `TEACH_VIDEOS`.
- Needs your confirmation:
  1. `media/video/aub-taqasim.mp4` is attached to "AUB Oriental Concert" (file/folder name says AUB), but the Listen page caption still says "Lebanese University". Confirm which is right.
  2. Dubai 2024 / Riyadh 2025 / Sharjah 2024 / Ehden / Baalbeck have no event-specific photos yet. "Music Around the World" shows generic stage-archive photos for them (labelled "Photograph from the stage archive"). Send event photos to replace them.
  3. No teaching videos exist in the project yet; Education shows an empty-state until `TEACH_VIDEOS` is filled.
  4. Features use: Hijaz Taqasim (video) and Hallucinations (original composition, audio).
