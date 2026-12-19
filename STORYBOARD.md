# Sunny Rainbow Valley — Complete 7-Color Storyboard & Continuity Plan

Seven connected 15-second (450 frames @ 30 fps, 1920×1080) kids animated Remotion videos introducing **Red, Orange, Yellow, Green, Blue, Indigo, and Violet**, plus stitched `Rainbow-Full-45s` (1350 frames) and `Rainbow-Full-105s` (3150 frames) compositions.

## Full 7-Character Cast (Original SVG Designs)
1. **Ruby** (`Red Robin`, `#EF4444`) — Berry-leaf crown tuft, cream belly, golden beak, wagging tail feathers, waving wing.
2. **Pip** (`Orange Fox Cub`, `#F97316`) — Pointy peach-lined ears, fluffy cream-tipped swishing tail, cream muzzle, waving paw.
3. **Sunny** (`Yellow Sunbeam Chick`, `#FACC15`) — Rotating golden sunbeam halo, crown feather tuft, orange beak, fluttering wing-arms.
4. **Fern** (`Green Frog`, `#22C55E`) — Perched expressive eyes, soft mint belly, wide happy smile, waving hand, bouncy legs.
5. **Skye** (`Blue Baby Whale`, `#3B82F6`) — Gentle spout droplet puff, cream belly, tail fluke, waving flipper.
6. **Indy** (`Indigo Owl`, `#4F46E5`) — Golden mini-star head tuft, ear tufts, periwinkle scalloped belly, starry eyes, waving wing.
7. **Vivi** (`Violet Butterfly Sprite`, `#9333EA`) — Shimmering lavender-spotted wings, curly golden-tipped antennae, waving hand.

## Clean Non-Overlapping Cast Growth (`1920×1080`)
Every episode smoothly interpolates existing characters from the previous episode's exact ending coordinates and scale so everyone stays centered above the karaoke bar (`bottom: 62px`) with zero clipping:
- **V1 End** (`scale 1.00`): Ruby `(560, 690)`
- **V2 End** (`scale 1.00`): Ruby `(495, 690)`, Pip `(960, 695)`
- **V3 End** (`scale 1.00`): Ruby `(495, 690)`, Pip `(960, 695)`, Sunny `(1410, 682)`
- **V4 End** (`scale 0.88`): Ruby `(320, 700)`, Pip `(690, 704)`, Sunny `(1060, 694)`, Fern `(1440, 706)`
- **V5 End** (`scale 0.78`): Ruby `(250, 710)`, Pip `(565, 712)`, Sunny `(880, 704)`, Fern `(1195, 712)`, Skye `(1520, 702)`
- **V6 End** (`scale 0.70`): Ruby `(210, 718)`, Pip `(475, 720)`, Sunny `(740, 712)`, Fern `(1005, 720)`, Skye `(1275, 710)`, Indy `(1555, 716)`
- **V7 Finale** (`scale 0.64`): Ruby `(185, 724)`, Pip `(445, 726)`, Sunny `(705, 718)`, Fern `(965, 726)`, Skye `(1225, 716)`, Indy `(1485, 722)`, Vivi `(1740, 712)`

## Episode Frame Budgets, Objects & Karaoke Lyrics (120 BPM)

| Ep | Composition ID | Character | 3 Recognizable Objects | Ending Sparkle Trail | Chorus Lyric (240–356 f) |
|---|---|---|---|---|---|
| 1 | `Rainbow-01-Red` | Ruby (Robin) | Strawberry, Ladybug, Shiny Apple | Orange | *"Sing the rainbow, bright and RED!"* |
| 2 | `Rainbow-02-Orange` | Pip (Fox) | Carrot, Butterfly, Orange Fruit | Yellow | *"RED and ORANGE in the sky!"* |
| 3 | `Rainbow-03-Yellow` | Sunny (Chick) | Banana, Sunflower, Buzzing Bee | Green | *"RED, ORANGE, YELLOW — glow!"* |
| 4 | `Rainbow-04-Green` | Fern (Frog) | Leaf, Broccoli, Pear | Blue | *"RED, ORANGE, YELLOW, GREEN!"* |
| 5 | `Rainbow-05-Blue` | Skye (Whale) | Blueberry, Raindrop, Blue Balloon | Indigo | *"Five bright colors — BLUE shines!"* |
| 6 | `Rainbow-06-Indigo` | Indy (Owl) | Denim Jeans, Iris Flower, Ink Drop | Violet | *"Six rich colors — INDIGO glow!"* |
| 7 | `Rainbow-07-Violet` | Vivi (Butterfly) | Grapes, Violet Flower, Plum | Finale Confetti | *"Red, Orange, Yellow, Green, Blue, Indigo, Violet!"* |

## Synthesized Audio (`public/audio/`)
All audio is generated deterministically in pure Python (`scripts/generate_audio.py`, zero API keys) at 44.1 kHz stereo, 120 BPM:
- `rainbow-01-red.wav` through `rainbow-07-violet.wav` (15.0 s each)
- `rainbow-full-45s.wav` (45.0 s seamless stitch, Episodes 1–3)
- `rainbow-full-105s.wav` (105.0 s seamless stitch, Episodes 1–7)
