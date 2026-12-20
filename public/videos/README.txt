Sunny Rainbow Valley — Claymation MP4 Drop-In Folder
=====================================================

Drop your 6 downloaded 10-second claymation MP4 clips here using these exact
filenames so `Rainbow-Full-105s` stitches them seamlessly to
`public/audio/sing_the_rainbow_together.mp3` (3,253 frames @ 30 fps):

  1. 01-red.mp4             -> Intro still (0-285 f) + Verse 1 RED (285-525 f, 8.0 s)
  2. 02-orange.mp4          -> Verse 2 ORANGE + Chorus 1 (525-1200 f, 22.5 s)
  3. 03-yellow-green.mp4    -> Verse 3 YELLOW + Verse 4 GREEN + Chorus 2 (1200-2145 f, 31.5 s)
  4. 04-blue.mp4            -> Verse 5 BLUE (2145-2385 f, 8.0 s trim)
  5. 05-indigo.mp4          -> Verse 6 INDIGO (2385-2685 f, 10.0 s exact 1:1)
  6. 06-violet-finale.mp4   -> Verse 7 VIOLET & Grand Finale (2685-3253 f, 18.9 s)

Notes:
- All video clips are automatically muted (volume = 0) so only
  `sing_the_rainbow_together.mp3` plays.
- If any MP4 is missing, `scripts/detect-videos.mjs` logs a clear warning and
  that slot automatically falls back to the matching still plate in
  `public/scenes/*.jpg` so builds and GitHub Actions renders never crash.
- Run `npm run detect-videos` after adding or removing MP4s locally
  (GitHub Actions runs this check automatically before rendering).
