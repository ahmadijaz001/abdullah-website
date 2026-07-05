import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

// Branded, generated Open Graph image applied site-wide (pages may override with
// their own image via metadata). Avoids needing a binary /og.jpg asset.
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "linear-gradient(135deg, #0F5132 0%, #0A3D26 100%)",
          color: "#F8F6F0",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#D4AF37" }}>
          <div style={{ width: 18, height: 18, background: "#D4AF37", transform: "rotate(45deg)" }} />
          <div style={{ fontSize: 30, letterSpacing: 4, fontWeight: 700 }}>Alnahda Academy</div>
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, marginTop: 40, maxWidth: 920 }}>
          Learn Quran Online With Expert Teachers Worldwide
        </div>
        <div style={{ fontSize: 30, color: "#E8CE7A", marginTop: 28 }}>
          One-on-one classes · Certified teachers · 3 free trial classes
        </div>
        <div
          style={{
            marginTop: 44,
            height: 4,
            width: 160,
            background: "linear-gradient(90deg, #E8CE7A, #D4AF37)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
