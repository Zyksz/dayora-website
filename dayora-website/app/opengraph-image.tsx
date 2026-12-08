import { ImageResponse } from "next/og";

export const alt = "Dayora — Every moment deserves to be remembered";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const sparkle =
  "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z";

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
          padding: "0 96px",
          background: "linear-gradient(135deg, #fff8f4 0%, #fdeef2 55%, #f1ecff 100%)",
          color: "#28242c",
          position: "relative"
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -120, width: 520, height: 520, borderRadius: 999, background: "radial-gradient(circle, #f8d2dc 0%, rgba(248,210,220,0) 70%)" }} />
        <div style={{ position: "absolute", right: 180, bottom: -200, width: 420, height: 420, borderRadius: 999, background: "radial-gradient(circle, #e3dcff 0%, rgba(227,220,255,0) 70%)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 92, height: 92, borderRadius: 28, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#ef9eac,#b39be8)", boxShadow: "0 18px 40px rgba(234,184,201,.6)" }}>
            <svg width="56" height="56" viewBox="0 0 24 24"><path d={sparkle} fill="#fff" /></svg>
          </div>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -3, display: "flex" }}>
            dayora<span style={{ color: "#e58da6" }}>.</span>
          </div>
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02, marginTop: 48, display: "flex", flexDirection: "column" }}>
          <span>Every moment deserves</span>
          <span style={{ color: "#d87e98", fontStyle: "italic" }}>to be remembered.</span>
        </div>
        <div style={{ fontSize: 28, color: "#77717c", marginTop: 30, display: "flex" }}>
          Special days, people, memories and adventures — in one happy place.
        </div>
      </div>
    ),
    size
  );
}
