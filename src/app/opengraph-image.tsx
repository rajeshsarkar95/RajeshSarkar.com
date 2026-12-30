import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Rajesh Sarkar, Full Stack Developer in Mohali, Punjab, India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "#f0f0f5",
          background:
            "radial-gradient(circle at 85% 15%, rgba(108,99,255,.35), transparent 35%), #0a0a0f",
          fontFamily: "Arial",
        }}
      >
        <div style={{ color: "#a78bfa", fontSize: 24, marginBottom: 24 }}>
          PORTFOLIO
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3 }}>
          Rajesh Sarkar
        </div>
        <div style={{ color: "#c4c4d4", fontSize: 36, marginTop: 24 }}>
          Full Stack Developer
        </div>
        <div style={{ color: "#a78bfa", fontSize: 26, marginTop: 20 }}>
          MERN · Next.js · TypeScript
        </div>
        <div style={{ color: "#9090a8", fontSize: 22, marginTop: 42 }}>
          Mohali, Punjab, India
        </div>
      </div>
    ),
    size
  );
}
