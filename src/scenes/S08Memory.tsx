import { useSceneFrame } from "../world/sceneFrame";
import React from "react";
import { AbsoluteFill } from "remotion";
import { lerp, mix, sp } from "../anim";
import { Wordmark } from "../components/BrandMark";
import { Caption } from "../components/Caption";
import { Bar } from "../components/Card";
import { CheckIcon, FolderIcon } from "../components/Icons";
import { copy } from "../copy";
import { colors, fonts, radius, shadow } from "../theme";
import { APPS, MEMORY, projectRow, WIN } from "../world/layout";
import { AppTile } from "./S07Connectors";

const NOTE = { x: 560, y: 900, w: 340, h: 210 };

export const S08Memory: React.FC = () => {
  const f = useSceneFrame();
  const win = sp(f, -14, "soft");
  const drop = sp(f, MEMORY.drop, "snappy", 10);
  const flash = lerp(f, [2, 6], [0, 1]) * (1 - lerp(f, [10, 22], [0, 1]));
  const note = sp(f, MEMORY.noteLand - 12, "soft", 14);
  const squash = sp(f, MEMORY.noteLand, "pop", 12);
  const landed = f >= MEMORY.noteLand;
  const check = lerp(f, [MEMORY.checkAt, MEMORY.checkAt + 8], [0, 1]);
  const shrink = sp(f, MEMORY.shrinkFrom, "soft");
  const row0 = projectRow(0);
  const main = { x: WIN.left + WIN.sidebar + 36, w: WIN.width - WIN.sidebar - 72 };

  return (
    <AbsoluteFill>
      {/* depth: stacked ghost windows behind */}
      {[2, 1].map((d) => (
        <div
          key={d}
          style={{
            position: "absolute",
            left: WIN.left + d * 22 + Math.sin(f / 25 + d) * 8,
            top: WIN.top - d * 30,
            width: WIN.width - d * 44,
            height: WIN.height,
            borderRadius: radius,
            background: colors.white,
            opacity: 0.35 / d,
            boxShadow: shadow.card,
          }}
        />
      ))}

      {/* app window */}
      <div
        style={{
          position: "absolute",
          left: WIN.left,
          top: WIN.top,
          width: WIN.width,
          height: WIN.height,
          borderRadius: radius,
          background: colors.white,
          boxShadow: shadow.soft,
          overflow: "hidden",
          opacity: win,
          transform: `translateY(${(1 - win) * 60}px)`,
          fontFamily: fonts.sans,
          color: colors.text,
        }}
      >
        {/* sidebar */}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: WIN.sidebar, background: colors.ivory, padding: "36px 24px" }}>
          <Wordmark size={34} />
          <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.08em", color: colors.muted, marginTop: 34 }}>PROJECTS</div>
        </div>
        {/* main */}
        <div style={{ position: "absolute", left: WIN.sidebar + 36, top: 40, right: 36 }}>
          <div style={{ fontFamily: fonts.serif, fontSize: 46, fontWeight: 500, letterSpacing: "-0.03em" }}>{copy.memory.projects[0]}</div>
          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            {["Instructions", "Files"].map((c, i) => (
              <div key={c} style={{ fontSize: 20, fontWeight: 600, padding: "8px 16px", borderRadius: 999, background: colors.ivory, color: colors.muted, display: "flex", gap: 8 }}>
                {c}
                {i === 1 ? <span style={{ color: colors.terracotta, transform: `scale(${1 + flash * 0.4})`, display: "inline-block" }}>{f >= 3 ? 4 : 3}</span> : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* project rows (scene-local, so the drop lands precisely) */}
      {copy.memory.projects.map((name, i) => {
        const r = projectRow(i);
        const p = sp(f, -12 + i * 3, "soft");
        const active = i === 0;
        return (
          <div
            key={name}
            style={{
              position: "absolute",
              left: r.x,
              top: r.y,
              width: r.w,
              height: r.h,
              borderRadius: 16,
              background: active ? (flash > 0 ? `rgba(217,119,87,${0.18 + flash * 0.3})` : colors.white) : "transparent",
              border: active ? `2px solid ${flash > 0.1 ? colors.terracotta : colors.ui}` : "2px solid transparent",
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "0 16px",
              fontFamily: fonts.sans,
              fontSize: 23,
              fontWeight: active ? 600 : 500,
              color: active ? colors.text : colors.muted,
              opacity: p * win,
              transform: `translateX(${(1 - p) * -30}px) scale(${active ? 1 + flash * 0.05 : 1})`,
              whiteSpace: "nowrap",
            }}
          >
            <FolderIcon size={28} color={active ? colors.terracotta : colors.muted} stroke={2} />
            {name}
          </div>
        );
      })}

      {/* the tile dropped by the pointer sinks into the project */}
      {f >= 0 && drop < 0.98 ? (
        <div
          style={{
            position: "absolute",
            left: row0.x + row0.w / 2 - APPS.card / 2,
            top: row0.y + row0.h / 2 - APPS.card / 2,
            transform: `scale(${1 - drop})`,
            opacity: 1 - drop,
          }}
        >
          <AppTile i={APPS.grabIndex} lifted={1} />
        </div>
      ) : null}

      {/* chat in the project: the reply gets shorter once the note lands (premio) */}
      <div style={{ position: "absolute", left: main.x, top: WIN.top + 250, width: main.w, opacity: win }}>
        <div style={{ marginLeft: "auto", width: "fit-content", padding: "14px 20px", borderRadius: radius, background: colors.ui, fontFamily: fonts.sans, fontSize: 22, fontWeight: 500 }}>
          Summarize the brief
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 30 }}>
          {[1, 0.94, 0.97, 0.9, 0.96, 0.7].map((w, i) => {
            const keep = i === 0 ? 1 : i === 1 ? 0.55 : 0;
            const ww = mix(w, keep * w, shrink);
            const vis = i < 2 ? 1 : 1 - shrink;
            return <Bar key={i} w={`${ww * 100}%`} h={16} style={{ opacity: vis, height: 16 * (i < 2 ? 1 : 1 - shrink * 0.9) }} />;
          })}
        </div>
      </div>

      {/* the post-it flies in and sticks itself on */}
      <div
        style={{
          position: "absolute",
          left: mix(1240, NOTE.x, note),
          top: mix(-260, NOTE.y, note),
          width: NOTE.w,
          height: NOTE.h,
          background: "#F2D2BC",
          borderRadius: 10,
          boxShadow: landed ? "0 14px 28px rgba(31,30,29,0.16)" : "0 50px 80px rgba(31,30,29,0.25)",
          transform: `rotate(${mix(38, -4, note)}deg) scale(${landed ? 1 + (1 - squash) * 0.08 : 1.08}, ${landed ? 1 - (1 - squash) * 0.08 : 1.08})`,
          transformOrigin: "50% 0%",
          padding: "34px 28px",
          fontFamily: fonts.serif,
          fontSize: 36,
          lineHeight: 1.1,
          fontWeight: 500,
          color: colors.text,
        }}
      >
        <div style={{ position: "absolute", left: "35%", top: -14, width: "30%", height: 28, background: "rgba(255,255,255,0.55)", transform: "rotate(2deg)" }} />
        {copy.memory.note}
        <div style={{ position: "absolute", right: 22, bottom: 18 }}>
          <CheckIcon size={52} color={colors.green} stroke={3} progress={check} />
        </div>
      </div>

      <Caption lines={copy.memory.caption} delay={10} />
    </AbsoluteFill>
  );
};
