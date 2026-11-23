import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = SITE_NAME;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generated once at build time, no external image needed
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        color: "white",
        background: "linear-gradient(135deg, #1d4ed8 0%, #7c3aed 100%)",
      }}
    >
      <div style={{ fontSize: 88, fontWeight: 700 }}>{SITE_NAME}</div>
      <div style={{ fontSize: 40, marginTop: 24, opacity: 0.85 }}>
        Posts, photos, likes, comments and profiles
      </div>
      <div style={{ fontSize: 28, marginTop: 56, opacity: 0.7 }}>
        Built with Next.js, React and Appwrite
      </div>
    </div>,
    size,
  );
}
