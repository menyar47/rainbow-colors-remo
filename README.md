# Sunny Rainbow Valley — 7-Color Remotion Series

Seven connected 15-second (450 frames @ 30 fps, 1920×1080) animated kids videos teaching **Red, Orange, Yellow, Green, Blue, Indigo, and Violet**, plus seamless stitched `Rainbow-Full-45s` and `Rainbow-Full-105s` compositions.

## Render MP4s From Your Android Phone (No PC Needed!)
This repo includes a ready-to-use GitHub Actions workflow at `.github/workflows/render-videos.yml`:

1. Upload/unzip this folder into a GitHub repository (public or private).
2. Open the **GitHub** app (or Chrome) on your Android phone and go to your repo's **Actions** tab.
3. Tap **Render Sunny Rainbow Valley MP4s** → **Run workflow**.
4. Pick a target (`all`, `full-105s`, `full-45s`, or any single episode like `Rainbow-04-Green`) and tap **Run workflow**.
5. Wait a few minutes until the green checkmark appears, scroll down to **Artifacts**, and tap `sunny-rainbow-valley-mp4s-...` to download the rendered MP4(s) directly to your phone!

## Local Preview & Render Commands
```bash
npm install
npm run typecheck
npm run start
```

Individual or full renders:
```bash
npx remotion render src/index.ts Rainbow-01-Red out/Rainbow-01-Red.mp4 --codec=h264 --crf=18
npx remotion render src/index.ts Rainbow-02-Orange out/Rainbow-02-Orange.mp4 --codec=h264 --crf=18
npx remotion render src/index.ts Rainbow-03-Yellow out/Rainbow-03-Yellow.mp4 --codec=h264 --crf=18
npx remotion render src/index.ts Rainbow-04-Green out/Rainbow-04-Green.mp4 --codec=h264 --crf=18
npx remotion render src/index.ts Rainbow-05-Blue out/Rainbow-05-Blue.mp4 --codec=h264 --crf=18
npx remotion render src/index.ts Rainbow-06-Indigo out/Rainbow-06-Indigo.mp4 --codec=h264 --crf=18
npx remotion render src/index.ts Rainbow-07-Violet out/Rainbow-07-Violet.mp4 --codec=h264 --crf=18
npx remotion render src/index.ts Rainbow-Full-45s out/Rainbow-Full-45s.mp4 --codec=h264 --crf=18
npx remotion render src/index.ts Rainbow-Full-105s out/Rainbow-Full-105s.mp4 --codec=h264 --crf=18
```

## Regenerate Synthesized Audio (Optional)
All 9 stereo WAV files are pre-generated inside `public/audio/`. To regenerate:
```bash
npm run audio
```
