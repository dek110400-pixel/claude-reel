import React from "react";
import { AbsoluteFill, Freeze, useCurrentFrame } from "remotion";
import { lerp, sp } from "./anim";
import { Backdrop } from "./components/Backdrop";
import { BrandMark, Wordmark } from "./components/BrandMark";
import { SafeZones } from "./components/SafeZones";
import { copy } from "./copy";
import { S01Hook } from "./scenes/S01Hook";
import { S02Chat } from "./scenes/S02Chat";
import { ARTIFACT_GRAB, ArtifactWindow, ARTIFACT } from "./scenes/S03Artifact";
import { S03Artifact } from "./scenes/S03Artifact";
import { S04DocsSlides } from "./scenes/S04DocsSlides";
import { S05Sheets } from "./scenes/S05Sheets";
import { S06Research } from "./scenes/S06Research";
import { AppTile, S07Connectors } from "./scenes/S07Connectors";
import { S08Memory } from "./scenes/S08Memory";
import { S09Agent } from "./scenes/S09Agent";
import { S10Voice } from "./scenes/S10Voice";
import { colors, DURATION_IN_FRAMES, END_HOLD, fonts, HEIGHT, PAN_FRAMES, SceneId, sceneStart, TIMELINE, WIDTH } from "./theme";
import { getCamera, OUTRO, slotOrigin, WORLD_H, WORLD_W } from "./world/camera";
import { pointerAt } from "./world/cursor";
import { APPS, MEMORY, OUTRO_T } from "./world/layout";
import { PointerLayer } from "./world/PointerLayer";
import { SceneFrameContext } from "./world/sceneFrame";

export type VideoProps = {
  /** Shows the Reels/TikTok UI safe zones. Preview only (false in the render). */
  showSafeZones: boolean;
};

/** Which component plays each screen of the world. Timing lives in theme.ts → SCENES. */
const SCREENS: Partial<Record<SceneId, React.FC>> = {
  "01-hook": S01Hook,
  "02-chat": S02Chat,
  "03-artifact": S03Artifact,
  "04-docs-slides": S04DocsSlides,
  "05-sheets": S05Sheets,
  "06-research": S06Research,
  "07-connectors": S07Connectors,
  "08-memory": S08Memory,
  "09-agent": S09Agent,
  "10-voice": S10Voice,
};

/** Filler tiles that complete the 3×4 mosaic (only visible in the outro). */
const FILLERS: { slot: [number, number]; bg: string; text: string; color: string }[] = [
  { slot: [2, 2], bg: colors.terracotta, text: copy.outro.tagline[0], color: colors.ivory },
  { slot: [0, 3], bg: colors.dark, text: copy.outro.tagline[1], color: colors.ivory },
];

const OUTRO_START = sceneStart("11-outro");
const DARK_TILES: SceneId[] = ["01-hook", "09-agent"];

/** Outro collapse: each tile flies into the centre of the world, staggered by distance. */
const collapse = (g: number, x: number, y: number) => {
  const ot = g - OUTRO_START;
  const d = Math.hypot(x + WIDTH / 2 - WORLD_W / 2, y + HEIGHT / 2 - WORLD_H / 2) / Math.hypot(WORLD_W / 2, WORLD_H / 2);
  const c = sp(ot, OUTRO.collapse[0] + (1 - d) * 4, "snappy", OUTRO.collapse[1] - OUTRO.collapse[0]);
  return {
    c,
    style: {
      transform: `translate(${(WORLD_W / 2 - (x + WIDTH / 2)) * c}px, ${(WORLD_H / 2 - (y + HEIGHT / 2)) * c}px) scale(${1 - c}) rotate(${c * 25}deg)`,
      opacity: 1 - lerp(c, [0.75, 1], [0, 1]),
    } as React.CSSProperties,
  };
};

const World: React.FC = () => {
  const g = useCurrentFrame();
  const cam = getCamera(g);
  const ot = g - OUTRO_START;
  const inOutro = ot >= 0;
  const skin = inOutro ? lerp(ot, [2, 14], [0, 1]) : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: WORLD_W,
        height: WORLD_H,
        transformOrigin: "0 0",
        transform: `translate(${WIDTH / 2 - cam.cx * cam.z}px, ${HEIGHT / 2 - cam.cy * cam.z}px) scale(${cam.z})`,
      }}
    >
      {/* world-space dot grid: it slides by during every pan → you feel the travel */}
      <div
        style={{
          position: "absolute",
          inset: -400,
          backgroundImage: "radial-gradient(rgba(31,30,29,0.13) 2px, transparent 2.4px)",
          backgroundSize: "56px 56px",
          opacity: 1 - skin * 0.6,
        }}
      />

      {TIMELINE.filter((s) => SCREENS[s.id]).map((s) => {
        const Screen = SCREENS[s.id]!;
        const live = g >= s.from - PAN_FRAMES - 1 && g < s.from + s.duration + 1;
        if (!live && !inOutro) return null;
        const local = inOutro ? (s.id === "10-voice" ? s.duration - 1 : s.still) : Math.max(-PAN_FRAMES, g - s.from);
        const o = slotOrigin(s.slot);
        const col = inOutro ? collapse(g, o.x, o.y) : null;
        return (
          <div
            key={s.id}
            style={{
              position: "absolute",
              left: o.x,
              top: o.y,
              width: WIDTH,
              height: HEIGHT,
              overflow: "hidden",
              borderRadius: skin * 70,
              background: skin > 0 && !DARK_TILES.includes(s.id) ? `rgba(251,248,242,${skin})` : undefined,
              boxShadow: skin > 0 ? `0 ${60 * skin}px ${140 * skin}px rgba(31,30,29,${0.25 * skin})` : undefined,
              ...(col ? col.style : {}),
            }}
          >
            <SceneFrameContext.Provider value={local}>
              <Freeze frame={Math.max(0, local)}>
                <Screen />
              </Freeze>
            </SceneFrameContext.Provider>
          </div>
        );
      })}

      {inOutro
        ? FILLERS.map((fl) => {
            const o = slotOrigin(fl.slot);
            const col = collapse(g, o.x, o.y);
            return (
              <div
                key={fl.text}
                style={{
                  position: "absolute",
                  left: o.x,
                  top: o.y,
                  width: WIDTH,
                  height: HEIGHT,
                  borderRadius: 70,
                  background: fl.bg,
                  opacity: skin,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: fonts.serif,
                  fontStyle: "italic",
                  fontWeight: 500,
                  fontSize: 200,
                  letterSpacing: "-0.03em",
                  color: fl.color,
                  ...col.style,
                }}
              >
                {fl.text}
              </div>
            );
          })
        : null}
    </div>
  );
};

/** Objects the pointer is carrying across screens (drawn in screen space). */
const Carried: React.FC = () => {
  const g = useCurrentFrame();
  const p = pointerAt(g);
  const v = pointerAt(g - 1);
  const tiltDeg = Math.max(-14, Math.min(14, (p.x - v.x) * 0.25));

  // 03 → 04: the artifact window, held by its title bar
  const a0 = sceneStart("03-artifact") + ARTIFACT_GRAB.at;
  if (g >= a0 && g < sceneStart("04-docs-slides")) {
    const lift = sp(g, a0, "snappy", 8);
    return (
      <div
        style={{
          position: "absolute",
          left: p.x - ARTIFACT_GRAB.dx,
          top: p.y - ARTIFACT_GRAB.dy,
          width: ARTIFACT.width,
          height: ARTIFACT.height,
          borderRadius: 32,
          background: colors.white,
          overflow: "hidden",
          boxShadow: `0 ${60 + lift * 40}px ${120 + lift * 60}px rgba(31,30,29,${0.2 + lift * 0.1})`,
          transform: `rotate(${tiltDeg}deg) scale(${1 + lift * 0.03})`,
          transformOrigin: `${ARTIFACT_GRAB.dx}px ${ARTIFACT_GRAB.dy}px`,
        }}
      >
        <ArtifactWindow f={g - sceneStart("03-artifact")} />
      </div>
    );
  }

  // 07 → 08: the Files app tile
  const b0 = sceneStart("07-connectors") + APPS.grabAt;
  if (g >= b0 && g < sceneStart("08-memory") + MEMORY.drop) {
    return (
      <div
        style={{
          position: "absolute",
          left: p.x - APPS.card / 2,
          top: p.y - APPS.card / 2,
          transform: `rotate(${tiltDeg}deg) scale(${1 + sp(g, b0, "snappy", 8) * 0.12})`,
          transformOrigin: `${APPS.card / 2}px ${APPS.card / 2}px`,
        }}
      >
        <AppTile i={APPS.grabIndex} lifted={1} />
      </div>
    );
  }
  return null;
};

/** Final card: wordmark + line + URL, after the mosaic dives into the centre. */
const Finale: React.FC = () => {
  const g = useCurrentFrame();
  const ot = g - OUTRO_START;
  if (ot < OUTRO_T.dive) return null;
  const dot = sp(ot, OUTRO_T.diveEnd - 6, "pop", 8);
  const mark = sp(ot, OUTRO_T.mark, "snappy");
  const tag = sp(ot, OUTRO_T.tagline, "snappy");
  const url = sp(ot, OUTRO_T.url, "snappy");
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start" }}>
      {/* the point where everything (and the pointer) disappeared */}
      <div style={{ position: "absolute", left: 540 - 40, top: 840 - 40, transform: `scale(${dot * (1 - mark) * 1.4})` }}>
        <BrandMark size={80} />
      </div>
      <div style={{ position: "absolute", top: 640, opacity: mark, transform: `translateY(${(1 - mark) * 50}px) scale(${0.9 + mark * 0.1})` }}>
        <Wordmark size={190} withMark={false} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 880,
          fontFamily: fonts.serif,
          fontWeight: 500,
          fontSize: 78,
          letterSpacing: "-0.025em",
          color: colors.text,
          opacity: tag,
          transform: `translateY(${(1 - tag) * 30}px)`,
          filter: `blur(${(1 - tag) * 8}px)`,
        }}
      >
        {copy.outro.tagline[0]} <span style={{ fontStyle: "italic", color: colors.terracotta }}>{copy.outro.tagline[1]}</span>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1010,
          fontFamily: fonts.sans,
          fontWeight: 600,
          fontSize: 40,
          color: colors.muted,
          opacity: url,
          transform: `translateY(${(1 - url) * 20}px)`,
        }}
      >
        {copy.outro.url}
        <div style={{ height: 4, marginTop: 8, borderRadius: 2, background: colors.terracotta, width: `${url * 100}%` }} />
      </div>
    </AbsoluteFill>
  );
};

export const Video: React.FC<VideoProps> = ({ showSafeZones }) => {
  const frame = useCurrentFrame();
  const holdFrom = DURATION_IN_FRAMES - END_HOLD;
  return (
    <AbsoluteFill style={{ backgroundColor: colors.ivory, overflow: "hidden" }}>
      {/* last END_HOLD frames are frozen → clean Reel loop */}
      <Freeze frame={holdFrom} active={frame >= holdFrom}>
        <Backdrop />
        <World />
        <Carried />
        <PointerLayer />
        <Finale />
      </Freeze>
      {showSafeZones ? <SafeZones /> : null}
    </AbsoluteFill>
  );
};
