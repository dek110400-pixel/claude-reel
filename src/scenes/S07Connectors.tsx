import { useSceneFrame } from "../world/sceneFrame";
import React from "react";
import { AbsoluteFill } from "remotion";
import { lerp, mix, sp } from "../anim";
import { Wordmark } from "../components/BrandMark";
import { Caption } from "../components/Caption";
import { CalendarIcon, DocIcon, FolderIcon, MailIcon } from "../components/Icons";
import { copy } from "../copy";
import { colors, fonts, sceneStart, shadow } from "../theme";
import { pointerAt } from "../world/cursor";
import { APPS, HUB, orbitAngle, ORBIT_R } from "../world/layout";

export const APP_ICONS = [MailIcon, CalendarIcon, FolderIcon, DocIcon];

/** App tile (also drawn by the carry layer while the pointer holds it). */
export const AppTile: React.FC<{ i: number; lifted?: number }> = ({ i, lifted = 0 }) => {
  const Icon = APP_ICONS[i];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div
        style={{
          width: APPS.card,
          height: APPS.card,
          borderRadius: 36,
          background: colors.white,
          boxShadow: lifted ? shadow.lift : shadow.card,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: `3px solid ${lifted ? colors.terracotta : "transparent"}`,
        }}
      >
        <Icon size={74} color={colors.text} stroke={1.8} />
      </div>
      <div style={{ fontFamily: fonts.sans, fontSize: 24, fontWeight: 600, color: colors.text }}>{copy.connectors.apps[i]}</div>
    </div>
  );
};

export const S07Connectors: React.FC = () => {
  const f = useSceneFrame();
  const g = f + sceneStart("07-connectors");
  const ptr = pointerAt(g);
  const grabbed = f >= APPS.grabAt;
  const panning = lerp(f, [60, 66], [1, 0]);

  const positions = [0, 1, 2, 3].map((i) => {
    const enter = sp(f, 2 + i * 3, "soft", 20);
    const r = mix(980, ORBIT_R, enter);
    const a = orbitAngle(i, f) - (1 - enter) * 1.2;
    return { x: HUB.x + Math.cos(a) * r, y: HUB.y + Math.sin(a) * r, enter };
  });

  const ring = (d: number) => ((f + d) % 36) / 36;

  return (
    <AbsoluteFill>
      {/* depth: orbit guides drifting */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={HUB.x} cy={HUB.y} r={ORBIT_R} fill="none" stroke="rgba(31,30,29,0.10)" strokeWidth={2} strokeDasharray="6 14" strokeDashoffset={-f * 2} />
        <circle cx={HUB.x} cy={HUB.y} r={ORBIT_R + 170} fill="none" stroke="rgba(217,119,87,0.10)" strokeWidth={2} strokeDasharray="2 18" strokeDashoffset={f * 1.5} />

        {/* connection lines + travelling pulses */}
        {positions.map((p, i) => {
          const isGrabbed = i === APPS.grabIndex && grabbed;
          const end = isGrabbed ? ptr : p;
          const draw = lerp(f, [12 + i * 3, 26 + i * 3], [0, 1]);
          const len = Math.hypot(end.x - HUB.x, end.y - HUB.y);
          const opacity = isGrabbed ? panning : 1;
          const pulseT = ((f - 20 - i * 6 + 200) % 22) / 22;
          return (
            <g key={i} opacity={opacity}>
              <line
                x1={HUB.x}
                y1={HUB.y}
                x2={end.x}
                y2={end.y}
                stroke={colors.terracotta}
                strokeWidth={isGrabbed ? 5 : 4}
                strokeLinecap="round"
                strokeDasharray={len}
                strokeDashoffset={len * (1 - draw)}
              />
              {draw >= 1 ? (
                <circle
                  cx={mix(end.x, HUB.x, pulseT)}
                  cy={mix(end.y, HUB.y, pulseT)}
                  r={11}
                  fill={colors.terracotta}
                  style={{ filter: "drop-shadow(0 0 10px rgba(217,119,87,0.9))" }}
                />
              ) : null}
            </g>
          );
        })}
      </svg>

      {/* hub pulses */}
      {[0, 12, 24].map((d) => (
        <div
          key={d}
          style={{
            position: "absolute",
            left: HUB.x - HUB.d / 2,
            top: HUB.y - HUB.d / 2,
            width: HUB.d,
            height: HUB.d,
            borderRadius: "50%",
            border: `3px solid ${colors.terracotta}`,
            opacity: (1 - ring(d)) * 0.5 * lerp(f, [14, 22], [0, 1]),
            transform: `scale(${1 + ring(d) * 0.7})`,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: HUB.x - HUB.d / 2,
          top: HUB.y - HUB.d / 2,
          width: HUB.d,
          height: HUB.d,
          borderRadius: "50%",
          background: colors.white,
          boxShadow: shadow.lift,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${1 + Math.sin(f / 6) * 0.015})`,
        }}
      >
        <Wordmark size={54} withMark={false} />
      </div>

      {/* orbiting app tiles */}
      {positions.map((p, i) =>
        i === APPS.grabIndex && grabbed ? null : (
          <div
            key={i}
            style={{
              position: "absolute",
              left: p.x - APPS.card / 2,
              top: p.y - APPS.card / 2,
              opacity: Math.min(1, p.enter * 2),
              transform: `rotate(${(1 - p.enter) * 30}deg)`,
            }}
          >
            <AppTile i={i} />
          </div>
        ),
      )}

      <Caption lines={copy.connectors.caption} delay={10} />
    </AbsoluteFill>
  );
};
