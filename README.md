# Claude Reel

28-second vertical spot (1080×1920, 30 fps) for the Claude app, built in code with [Remotion](https://www.remotion.dev).

- **Live preview (iPhone-friendly):** https://dek110400-pixel.github.io/claude-reel/
- **Latest render (MP4 + draft + control stills):** https://github.com/dek110400-pixel/claude-reel/releases/latest

Every push to `main` re-renders the video (`.github/workflows/render.yml`) and redeploys the preview (`.github/workflows/pages.yml`).

## How it works

The spot is **one continuous world**, not a list of clips. Every scene is a screen on a 3×4 grid
(`slot` in `src/theme.ts`); a camera travels between them (`src/world/camera.ts`) and in the outro
pulls back to show them all as a mosaic.

The **pointer is the protagonist** (`src/world/cursor.ts`): it clicks, grabs the artifact window
and carries it to the next screen, pulls a slide until it fills the screen, flings the dashboard
aside, catches an app icon out of its orbit, falls asleep while the terracotta *agent* pointer keeps
working, wakes up to tap the mic, and finally dives into the centre. Its path is a list of keyframes,
each one pinned either to a scene's screen or to the viewer's screen.

## Where to change things

| What | File |
| --- | --- |
| On-screen text (captions, UI labels) | `src/copy.ts` — wrap a word in `*asterisks*` to make it terracotta italic |
| Colors, fonts, sizes, springs, safe zones | `src/theme.ts` |
| Scene timing (in beats of 15 frames = 120 BPM) and still frames | `src/theme.ts` → `SCENES` |
| Scene order / which component plays | `src/Video.tsx` |
| Where things sit and when the pointer touches them | `src/world/layout.ts` |
| The pointer's path, clicks and drags | `src/world/cursor.ts` |
| One scene's animation | `src/scenes/SXX*.tsx` |
| Official logo | `src/components/BrandMark.tsx` (placeholder — the real mark is not recreated) |

Scene lengths must add up to 56 beats (28 s). If you move a button in a scene, move the matching
point in `src/world/layout.ts` so the pointer still lands on it.

## Music

Upload a royalty-free 120 BPM track as `public/music.mp3` (GitHub → Add file → Upload files → folder `public`).
The workflow muxes it onto the video without re-encoding the picture, trims to 28 s and fades out over the last 0.5 s.
No file → silent video, the pipeline still works.

## Local commands (optional)

```bash
npm ci
npm run studio          # Remotion Studio
npm run preview:dev     # the Pages preview app
npx remotion render ClaudeReel out/claude-reel.mp4 --crf=18
```
