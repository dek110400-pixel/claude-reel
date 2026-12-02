import { useSceneFrame } from "../world/sceneFrame";
import React from "react";
import { AbsoluteFill } from "remotion";
import { lerp, mix, sp } from "../anim";
import { Caption } from "../components/Caption";
import { copy } from "../copy";
import { colors, fonts, radius, sceneStart, shadow } from "../theme";
import { pointerAt } from "../world/cursor";
import { DASH, GRID, gridCellCenter, gridColX, SHEET } from "../world/layout";

const HEAD = ["Week", "Sign-ups", "Visits", "Shares", "Press"];
const DATA = [
  [1, 120, 2400, 80, 1],
  [2, 210, 3900, 140, 2],
  [3, 180, 3300, 120, 2],
  [4, 340, 6100, 260, 4],
  [5, 290, 5200, 210, 3],
  [6, 460, 8800, 390, 6],
];
const MAXV = 460;
const BARS = { left: 150, right: 930, top: 760, bottom: 1000 };
const barX = (r: number) => BARS.left + 20 + r * ((BARS.right - BARS.left - 40) / 6);
const BAR_W = 84;
const barTop = (r: number) => BARS.bottom - (DATA[r][1] / MAXV) * (BARS.bottom - BARS.top);

export const S05Sheets: React.FC = () => {
  const f = useSceneFrame();
  const g = f + sceneStart("05-sheets");

  // opens from the full-screen white slide of scene 4 → shrinks into the dashboard
  const open = sp(f, 0, "snappy", 14);
  const rect = {
    x: mix(0, DASH.left, open),
    y: mix(0, DASH.top, open),
    w: mix(1080, DASH.width, open),
    h: mix(1920, DASH.height, open),
  };
  const content = lerp(f, [4, 10], [0, 1]);

  // marquee selection driven by the pointer
  const ptr = pointerAt(g);
  const selecting = f >= SHEET.selectFrom;
  const a = gridCellCenter(SHEET.selectCol, 0);
  const selBottom = f < SHEET.selectTo ? Math.max(a.y, ptr.y) : gridCellCenter(SHEET.selectCol, 5).y;
  const selRows = (r: number) => selecting && gridCellCenter(SHEET.selectCol, r).y <= selBottom + 10;

  const kpiT = lerp(f, [SHEET.kpi[0], SHEET.kpi[1]], [0, 1], (t) => 1 - Math.pow(1 - t, 3));

  return (
    <AbsoluteFill>
      {/* depth: drifting giant digits */}
      <div style={{ position: "absolute", left: -80 - f * 1.2, top: 1180, fontFamily: fonts.serif, fontSize: 380, color: colors.terracotta, opacity: 0.07, letterSpacing: "-0.04em", whiteSpace: "nowrap" }}>
        1 600 342 18
      </div>

      {/* dashboard card */}
      <div
        style={{
          position: "absolute",
          left: rect.x,
          top: rect.y,
          width: rect.w,
          height: rect.h,
          borderRadius: radius * open,
          background: colors.white,
          boxShadow: shadow.soft,
        }}
      />

      <div style={{ position: "absolute", inset: 0, opacity: content, fontFamily: fonts.sans, color: colors.text }}>
        {/* grid */}
        {[-1, 0, 1, 2, 3, 4, 5].map((r) =>
          HEAD.map((h, c) => {
            const isHead = r < 0;
            const delay = 6 + (r + 1 + c) * 1.4;
            const p = sp(f, delay, "snappy", 10);
            const y = GRID.top + (r + 1) * GRID.rowH;
            const sel = !isHead && c === SHEET.selectCol && selRows(r);
            const v = isHead ? h : DATA[r][c];
            return (
              <div
                key={`${r}-${c}`}
                style={{
                  position: "absolute",
                  left: gridColX(c),
                  top: y,
                  width: GRID.colW[c] - 4,
                  height: GRID.rowH - 4,
                  borderRadius: 10,
                  background: sel ? "rgba(217,119,87,0.18)" : isHead ? colors.ivory : r % 2 ? "#FAF7F1" : colors.white,
                  border: `2px solid ${sel ? colors.terracotta : "transparent"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: c === 0 ? "flex-start" : "flex-end",
                  padding: "0 14px",
                  fontSize: isHead ? 20 : 24,
                  fontWeight: isHead ? 600 : 500,
                  color: isHead ? colors.muted : colors.text,
                  fontVariantNumeric: "tabular-nums",
                  opacity: p,
                  transform: `translateY(${(1 - p) * -16}px) scale(${0.9 + p * 0.1})`,
                }}
              >
                {typeof v === "number" ? v.toLocaleString("en-US") : v}
              </div>
            );
          }),
        )}

        {/* chart frame */}
        <div style={{ position: "absolute", left: BARS.left, top: BARS.bottom + 4, width: BARS.right - BARS.left, height: 3, background: colors.ui }} />
        <div style={{ position: "absolute", left: BARS.left, top: BARS.top - 44, fontSize: 22, fontWeight: 600, color: colors.muted }}>Sign-ups per week</div>

        {DATA.map((row, r) => {
          const fly = sp(f, SHEET.fly + r * 2, "soft", 16);
          const grow = sp(f, SHEET.fly + 8 + r * 2, "pop");
          const from = gridCellCenter(SHEET.selectCol, r);
          const to = { x: barX(r) + BAR_W / 2, y: barTop(r) - 30 };
          const flying = f >= SHEET.fly + r * 2 && fly < 0.98;
          const h = (BARS.bottom - barTop(r)) * grow;
          return (
            <React.Fragment key={r}>
              <div
                style={{
                  position: "absolute",
                  left: barX(r),
                  top: BARS.bottom - h,
                  width: BAR_W,
                  height: h,
                  borderRadius: "14px 14px 4px 4px",
                  background: r === 5 ? colors.terracotta : r === 3 ? colors.clay : "#E9C3B3",
                }}
              />
              {flying ? (
                <div
                  style={{
                    position: "absolute",
                    left: mix(from.x, to.x, fly) - 40,
                    top: mix(from.y, to.y, fly) - 20 - Math.sin(fly * Math.PI) * 90,
                    width: 80,
                    textAlign: "center",
                    fontSize: 26,
                    fontWeight: 700,
                    color: colors.clay,
                    transform: `scale(${1 + Math.sin(fly * Math.PI) * 0.4})`,
                  }}
                >
                  {row[1]}
                </div>
              ) : null}
              {grow > 0.6 ? (
                <div style={{ position: "absolute", left: barX(r), width: BAR_W, top: BARS.bottom - h - 34, textAlign: "center", fontSize: 22, fontWeight: 600, color: colors.text, opacity: (grow - 0.6) * 2.5 }}>
                  {row[1]}
                </div>
              ) : null}
            </React.Fragment>
          );
        })}

        {/* KPI cards count up */}
        {copy.sheets.kpis.map((kpi, i) => {
          const p = sp(f, SHEET.kpi[0] - 6 + i * 3, "snappy");
          const left = 140 + i * 270;
          return (
            <div
              key={kpi.label}
              style={{
                position: "absolute",
                left,
                top: 1060,
                width: 250,
                height: 200,
                borderRadius: radius,
                background: i === 0 ? colors.dark : colors.ivory,
                color: i === 0 ? colors.ivory : colors.text,
                padding: "26px 26px",
                opacity: p,
                transform: `translateY(${(1 - p) * 40}px)`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 500, opacity: 0.7 }}>{kpi.label}</div>
              <div style={{ fontFamily: fonts.serif, fontSize: 76, fontWeight: 500, letterSpacing: "-0.03em", marginTop: 18, fontVariantNumeric: "tabular-nums" }}>
                {Math.round(kpi.value * kpiT).toLocaleString("en-US")}
              </div>
            </div>
          );
        })}
      </div>

      <Caption lines={copy.sheets.caption} delay={10} />
    </AbsoluteFill>
  );
};
