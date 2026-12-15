import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#16150f" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path d="M4 15.5h24" stroke="#f3efe6" strokeOpacity=".28" strokeWidth="1" strokeDasharray="1.5 2" />
          <path
            d="M4 21c2.5-7 5-8.5 8-7.5s6 3 9 2.5 3-5 4.6-5.2S27.5 16 28.5 22"
            fill="none"
            stroke="#ff7a3d"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
