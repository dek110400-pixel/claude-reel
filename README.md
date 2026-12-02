# Claude Reel

28-second vertical spot (1080×1920, 30 fps) for the Claude app, built in code with [Remotion](https://www.remotion.dev).

- **Live preview (iPhone-friendly):** https://dek110400-pixel.github.io/claude-reel/
- **Latest render (MP4 + draft + control stills):** https://github.com/dek110400-pixel/claude-reel/releases/latest

Every push to `main` re-renders the video (`.github/workflows/render.yml`) and redeploys the preview (`.github/workflows/pages.yml`).

## Where to change things

| What | File |
| --- | --- |
| On-screen text (captions, UI labels) | `src/copy.ts` — wrap a word in `*asterisks*` to make it terracotta italic |
| Colors, fonts, sizes, springs, safe zones | `src/theme.ts` |
| Scene timing (in beats of 15 frames = 120 BPM) and still frames | `src/theme.ts` → `SCENES` |
| Scene order / which component plays | `src/Video.tsx` |
| One scene's animation | `src/scenes/SXX*.tsx` |
| Official logo | `src/components/BrandMark.tsx` (placeholder — the real mark is not recreated) |

Scene lengths must add up to 56 beats (28 s).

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
