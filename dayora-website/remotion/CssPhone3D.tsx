import React from "react";
import { HomeScreen } from "@/components/phone-screen";

/**
 * A phone with real depth built from stacked CSS layers, so it can rotate in 3D while the
 * screen stays crisp live DOM. (drei's <Html> breaks when Remotion unmounts a scene.)
 */
export function CssPhone3D({ rotateX = 0, rotateY = 0, rotateZ = 0, zoom = 1.6, children }: { rotateX?: number; rotateY?: number; rotateZ?: number; zoom?: number; children?: React.ReactNode }) {
  const W = 264 * zoom;
  const H = 510 * zoom;
  const R = 37 * zoom;
  const depth = 16 * zoom;
  const layers = 18;
  // Glare slides across as the phone turns.
  const glare = 50 + rotateY * 0.9;

  return (
    <div style={{ width: W, height: H, perspective: 2400, position: "relative" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`
        }}
      >
        {/* Body thickness: the middle layers are the pastel metal rim */}
        {Array.from({ length: layers }).map((_, i) => {
          const t = i / (layers - 1);
          const rim = t > 0.2 && t < 0.8;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: R,
                background: rim ? `linear-gradient(90deg, #c98ea2, #f2c9d6 ${glare}%, #c98ea2)` : "#2b2630",
                transform: `translateZ(${-t * depth}px)`
              }}
            />
          );
        })}
        {/* Front glass + bezel */}
        <div style={{ position: "absolute", inset: 0, borderRadius: R, background: "#29252d", padding: 8 * zoom, transform: "translateZ(0.5px)", boxShadow: "inset 0 0 0 2px #3a3340" }}>
          <div style={{ width: 248, height: 494, zoom, borderRadius: 30, overflow: "hidden", position: "relative", background: "#fffaf7", fontFamily: "'DM Sans', Arial, sans-serif", color: "#28242c" }}>
            {children ?? <HomeScreen />}
            <div style={{ position: "absolute", width: 82, height: 19, background: "#29252d", top: 3, left: "50%", transform: "translateX(-50%)", borderRadius: "0 0 13px 13px" }} />
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: R,
              pointerEvents: "none",
              background: `linear-gradient(115deg, transparent ${glare - 22}%, rgba(255,255,255,.22) ${glare}%, transparent ${glare + 14}%)`
            }}
          />
        </div>
        {/* Back panel */}
        <div style={{ position: "absolute", inset: 0, borderRadius: R, background: "linear-gradient(135deg,#f3c4d2,#cbb8f2)", transform: `translateZ(${-depth - 0.5}px) rotateY(180deg)` }} />
      </div>
    </div>
  );
}
