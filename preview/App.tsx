import React, { useCallback, useEffect, useRef, useState } from "react";
import { Player, PlayerRef } from "@remotion/player";
// Same composition as the render — no duplicated code.
import "../src/fonts";
import { Video } from "../src/Video";
import { DURATION_IN_FRAMES, FPS, HEIGHT, TIMELINE, WIDTH } from "../src/theme";

const C = { ivory: "#F5F0E8", dark: "#141413", terra: "#D97757", ui: "#2A2926", muted: "#9C968B" };

const btn: React.CSSProperties = {
  appearance: "none",
  border: "none",
  borderRadius: 14,
  padding: "12px 14px",
  font: "600 15px -apple-system, system-ui, sans-serif",
  color: C.ivory,
  background: C.ui,
  minHeight: 44,
};

export const App: React.FC = () => {
  const player = useRef<PlayerRef>(null);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [safeZones, setSafeZones] = useState(false);

  useEffect(() => {
    const p = player.current;
    if (!p) return;
    const onFrame = (e: { detail: { frame: number } }) => setFrame(e.detail.frame);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    p.addEventListener("frameupdate", onFrame);
    p.addEventListener("play", onPlay);
    p.addEventListener("pause", onPause);
    return () => {
      p.removeEventListener("frameupdate", onFrame);
      p.removeEventListener("play", onPlay);
      p.removeEventListener("pause", onPause);
    };
  }, []);

  const seek = useCallback((f: number) => {
    player.current?.seekTo(f);
    setFrame(f);
  }, []);

  const current = [...TIMELINE].reverse().find((s) => frame >= s.from) ?? TIMELINE[0];

  return (
    <div style={{ maxWidth: 520, margin: "0 auto" }}>
      <Player
        ref={player}
        component={Video}
        inputProps={{ showSafeZones: safeZones }}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        compositionWidth={WIDTH}
        compositionHeight={HEIGHT}
        style={{ width: "100%", aspectRatio: `${WIDTH} / ${HEIGHT}` }}
        loop
        clickToPlay
        acknowledgeRemotionLicense
      />

      <div style={{ padding: "14px 16px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            style={{ ...btn, background: C.terra, minWidth: 92 }}
            onClick={() => player.current?.toggle()}
          >
            {playing ? "Pause" : "Play"}
          </button>
          <div style={{ flex: 1, fontVariantNumeric: "tabular-nums", fontSize: 15, lineHeight: 1.3 }}>
            <div>
              Frame <b>{frame}</b> / {DURATION_IN_FRAMES - 1}
            </div>
            <div style={{ color: C.muted }}>
              {(frame / FPS).toFixed(2)} s · {current.label}
            </div>
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: C.muted }}>
            <input type="checkbox" checked={safeZones} onChange={(e) => setSafeZones(e.target.checked)} style={{ width: 22, height: 22 }} />
            Safe zones
          </label>
        </div>

        <input
          type="range"
          min={0}
          max={DURATION_IN_FRAMES - 1}
          value={frame}
          onChange={(e) => seek(Number(e.target.value))}
          style={{ width: "100%", height: 36, marginTop: 10, accentColor: C.terra }}
          aria-label="Timeline"
        />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 8 }}>
          {TIMELINE.map((s, i) => (
            <button
              key={s.id}
              onClick={() => seek(s.from)}
              style={{
                ...btn,
                padding: "10px 6px",
                fontSize: 13,
                background: current.id === s.id ? C.terra : C.ui,
              }}
            >
              {i + 1}. {s.label}
            </button>
          ))}
        </div>

        <p style={{ color: C.muted, fontSize: 13, lineHeight: 1.5, marginTop: 18 }}>
          1080×1920 · {FPS} fps · {(DURATION_IN_FRAMES / FPS).toFixed(1)} s. Live preview of the Remotion composition (no music).
          The final MP4 is attached to the latest GitHub Release.
        </p>
      </div>
    </div>
  );
};
