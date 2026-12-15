import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#16150f",
          color: "#f3efe6",
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        KD
        <div style={{ position: "absolute", right: 10, bottom: 10, width: 8, height: 8, background: "#ff7a3d" }} />
      </div>
    ),
    size,
  );
}
