Sunny Rainbow Valley — Zero-Loop 10-Clip MP4 Drop-In Folder
=============================================================

Drop your 10 claymation MP4 clips here using these exact filenames so
`Rainbow-Full-105s` stitches them with ZERO awkward loops tightly synced to
`public/audio/sing_the_rainbow_together.mp3` (3,253 frames @ 30 fps):

  1.  00-intro.mp4              -> 00:00.0–00:09.5 (0–285 f,   9.5 s @ 1.0x)  Empty valley -> Ruby flies in from top!
  2.  01-red.mp4                -> 00:09.5–00:17.5 (285–525 f, 8.0 s @ 1.0x)  Ruby greets, strawberry, ladybug, apple
  3.  02-orange.mp4             -> 00:17.5–00:25.5 (525–765 f, 8.0 s @ 1.0x)  Orange verse (no loop)
  4.  02b-chorus1-bridge.mp4    -> 00:25.5–00:40.0 (765–1200 f, 14.5 s @ 0.72x) Chorus 1 dance party
  5.  03-yellow-green.mp4       -> 00:40.0–00:57.5 (1200–1725 f, 17.5 s @ 0.60x) Yellow verse -> Green frog leaps in
  6.  03b-chorus2-bridge.mp4    -> 00:57.5–01:11.5 (1725–2145 f, 14.0 s @ 0.75x) Chorus 2 4-friend dance party
  7.  04-blue.mp4               -> 01:11.5–01:19.5 (2145–2385 f, 8.0 s @ 1.0x) Blue verse (8.0s trim)
  8.  05-indigo.mp4             -> 01:19.5–01:29.5 (2385–2685 f, 10.0 s @ 1.0x) Indigo verse (exact 1:1)
  9.  06-violet-finale.mp4      -> 01:29.5–01:39.5 (2685–2985 f, 10.0 s @ 1.0x) Violet verse (no loop)
  10. 06b-finale-goodbye.mp4    -> 01:39.5–01:48.4 (2985–3253 f, 8.9 s @ 1.0x) 7-friend "Bye-Bye!" wave & pull-back

Notes:
- All video clips are automatically muted (`volume={0}`) so only
  `sing_the_rainbow_together.mp3` plays.
- If any MP4 is missing, `scripts/detect-videos.mjs` logs a clear warning and
  that slot automatically falls back to its matching still plate in
  `public/scenes/*.jpg` so builds and GitHub Actions renders never crash.
- Run `npm run detect-videos` after adding or removing MP4s locally
  (GitHub Actions runs this check automatically before rendering).
