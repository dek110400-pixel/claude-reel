import React from "react";
import { useCurrentFrame } from "remotion";
import { sp } from "../anim";
import { colors, fonts } from "../theme";
import { isHolding, pointerAt, pressAt, rippleAt, SLEEP, VISIBLE } from "./cursor";

const Arrow: React.FC<{ fill: string; size: number }> = ({ fill, size }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" style={{ display: "block", overflow: "visible" }}>
    <path d="M4 3 L4 22 L9.5 17 L13 25 L16.5 23.5 L13 15.8 L20.5 15.5 Z" fill={fill} stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);

/**
 * The pointer, drawn in screen space above the whole world.
 * Squashes on clicks, shrinks + rings while dragging, leaves a short motion
 * trail when it moves fast, dozes off (zzz) during the night scene.
 */
export const PointerLayer: React.FC = () => {
  const g = useCurrentFrame();
  if (g < VISIBLE[0] || g > VISIBLE[1]) return null;

  const p = pointerAt(g);
  const spawn = sp(g, VISIBLE[0], "pop", 10);
  const dive = 1 - sp(g, VISIBLE[1] - 10, "snappy", 10);
  const hold = isHolding(g) ? 1 : 0;
  const press = pressAt(g);
  const ripple = rippleAt(g);

  const asleep = g >= SLEEP[0] && g < SLEEP[1];
  const sleepIn = sp(g, SLEEP[0], "soft", 14) * (1 - sp(g, SLEEP[1], "pop", 8));
  const bob = asleep ? Math.sin(g / 9) * 6 : 0;
  const wakeJolt = g >= SLEEP[1] && g < SLEEP[1] + 8 ? Math.sin(((g - SLEEP[1]) / 8) * Math.PI) * -24 : 0;

  const scale = spawn * dive * (1 - press * 0.16) * (1 - hold * 0.12);

  // motion trail from the last frames
  const prev = [1, 2, 3].map((d) => pointerAt(g - d));
  const speed = Math.hypot(p.x - prev[0].x, p.y - prev[0].y);
  const trail = Math.min(1, Math.max(0, (speed - 14) / 40));

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {trail > 0
        ? prev.map((q, i) => (
            <div key={i} style={{ position: "absolute", left: q.x, top: q.y, opacity: trail * (0.28 - i * 0.08), transform: `scale(${scale})`, transformOrigin: "0 0" }}>
              <Arrow fill={colors.dark} size={56} />
            </div>
          ))
        : null}

      {/* click ripple */}
      {ripple > 0 ? (
        <div
          style={{
            position: "absolute",
            left: p.x - 70 * ripple,
            top: p.y - 70 * ripple,
            width: 140 * ripple,
            height: 140 * ripple,
            borderRadius: "50%",
            border: `5px solid ${colors.terracotta}`,
            opacity: 1 - ripple,
          }}
        />
      ) : null}

      {/* drag ring */}
      {hold ? (
        <div
          style={{
            position: "absolute",
            left: p.x - 26,
            top: p.y - 26,
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: "rgba(217,119,87,0.22)",
            border: `3px solid ${colors.terracotta}`,
            transform: `scale(${0.9 + Math.sin(g / 3) * 0.08})`,
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          left: p.x,
          top: p.y + bob + wakeJolt,
          transform: `scale(${scale}) rotate(${sleepIn * -28}deg)`,
          transformOrigin: "4px 3px",
          filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.28))",
        }}
      >
        <Arrow fill={colors.dark} size={56} />
      </div>

      {/* zzz — the premio */}
      {asleep
        ? [0, 1, 2].map((i) => {
            const t = (((g - SLEEP[0]) / 30 + i / 3) % 1);
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: p.x + 44 + t * 50 + i * 6,
                  top: p.y - 10 - t * 110,
                  fontFamily: fonts.serif,
                  fontStyle: "italic",
                  fontWeight: 500,
                  fontSize: 30 + t * 18,
                  color: colors.terracotta,
                  opacity: sleepIn * Math.sin(t * Math.PI),
                }}
              >
                z
              </div>
            );
          })
        : null}
    </div>
  );
};
