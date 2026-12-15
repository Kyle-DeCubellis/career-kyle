import { ImageResponse } from "next/og";

export const alt = "Kyle DeCubellis - VP of Product, Consumer Hardware";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f3efe6";
const INK = "#16150f";
const MUTED = "#5c574c";
const RULE = "#d6d0c2";
const SIGNAL = "#b5400b";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          padding: "64px 72px",
          backgroundImage: `linear-gradient(${RULE} 1px, transparent 1px), linear-gradient(90deg, ${RULE} 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: MUTED, letterSpacing: 2 }}>
          <span>VP OF PRODUCT / CONSUMER HARDWARE</span>
          <span style={{ color: SIGNAL }}>FIG. 1</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>Kyle DeCubellis</div>
          <div style={{ fontSize: 40, marginTop: 24, color: MUTED, lineHeight: 1.2, maxWidth: 900 }}>
            I turn prototypes into products that ship by the million.
          </div>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 26, borderTop: `2px solid ${INK}`, paddingTop: 24 }}>
          <span>Bose</span>
          <span>Hatch</span>
          <span>Raycon</span>
          <span style={{ marginLeft: "auto", color: SIGNAL }}>5M+ units shipped</span>
        </div>
      </div>
    ),
    size,
  );
}
