import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";

export const C = {
  ink: "#29252d",
  paper: "#fffdfb",
  cream: "#fff8f4",
  pink: "#f4a4b7",
  rose: "#d97891",
  lilac: "#b39be8",
  peach: "#ffede5",
  muted: "#77717c"
};

export const sans = "'DM Sans', Arial, sans-serif";
export const serif = "'Playfair Display', Georgia, serif";

export const ease = Easing.bezier(0.22, 1, 0.36, 1);

/** interpolate with clamping and the house easing. */
export function tween(frame: number, input: [number, number], output: [number, number], easing = ease) {
  return interpolate(frame, input, output, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
}

export function useSpring(delay = 0, config: Parameters<typeof spring>[0]["config"] = { damping: 14, stiffness: 120 }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config });
}

/**
 * Every scene enters with a quick zoom-in punch and leaves with a short zoom/blur,
 * the hard-cut rhythm of the reference showreel.
 */
export function Scene({ children, duration, bg, style }: { children: React.ReactNode; duration: number; bg: string; style?: React.CSSProperties }) {
  const frame = useCurrentFrame();
  const enter = tween(frame, [0, 10], [1.08, 1]);
  const exit = tween(frame, [duration - 6, duration], [1, 1.04], Easing.in(Easing.quad));
  const blur = tween(frame, [duration - 5, duration], [0, 8], Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden", fontFamily: sans, color: C.ink, ...style }}>
      <AbsoluteFill style={{ transform: `scale(${enter * exit})`, filter: blur ? `blur(${blur}px)` : undefined }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
}

/** Soft sky with drifting clouds, a nod to the reference's device-over-sky shots. */
export function Sky({ tint = "#dfeeff" }: { tint?: string }) {
  const frame = useCurrentFrame();
  const clouds = [
    { x: 8, y: 22, w: 520, s: 0.25 },
    { x: 62, y: 12, w: 640, s: 0.18 },
    { x: 30, y: 70, w: 700, s: 0.3 },
    { x: 78, y: 64, w: 480, s: 0.22 }
  ];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${tint} 0%, #f6f1ff 60%, #fff6f2 100%)` }}>
      {clouds.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${c.x}%`,
            top: `${c.y}%`,
            width: c.w,
            height: c.w * 0.36,
            borderRadius: "50%",
            background: "rgba(255,255,255,.85)",
            filter: "blur(40px)",
            transform: `translateX(${frame * c.s * 3 - 120}px)`
          }}
        />
      ))}
    </AbsoluteFill>
  );
}

/** An animated hand cursor that glides between points and clicks. */
export function Cursor({ path, clicks = [] }: { path: { f: number; x: number; y: number }[]; clicks?: number[] }) {
  const frame = useCurrentFrame();
  let x = path[0].x;
  let y = path[0].y;
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    if (frame >= a.f) {
      x = tween(frame, [a.f, b.f], [a.x, b.x], Easing.bezier(0.45, 0, 0.2, 1));
      y = tween(frame, [a.f, b.f], [a.y, b.y], Easing.bezier(0.45, 0, 0.2, 1));
    }
  }
  const press = clicks.reduce((acc, c) => Math.max(acc, frame >= c && frame < c + 8 ? 1 - Math.abs(frame - c - 3) / 5 : 0), 0);
  const ripple = clicks.find((c) => frame >= c && frame < c + 18);
  const appear = tween(frame, [path[0].f, path[0].f + 6], [0, 1]);
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 50, opacity: appear, pointerEvents: "none" }}>
      {ripple !== undefined && (
        <div
          style={{
            position: "absolute",
            left: 10,
            top: 4,
            width: 70,
            height: 70,
            marginLeft: -35,
            marginTop: -35,
            borderRadius: "50%",
            border: `3px solid ${C.rose}`,
            opacity: tween(frame, [ripple, ripple + 18], [0.9, 0]),
            transform: `scale(${tween(frame, [ripple, ripple + 18], [0.3, 1.4])})`
          }}
        />
      )}
      <svg width="54" height="58" viewBox="0 0 27 29" style={{ transform: `scale(${1 - press * 0.14})`, transformOrigin: "10px 4px", filter: "drop-shadow(0 6px 10px rgba(40,30,40,.25))" }}>
        <path
          d="M9.2 1.5c1.1 0 2 .9 2 2v8.2l.9-.2c.3-.9 1.2-1.5 2.1-1.4.9.1 1.6.7 1.9 1.5.4-.6 1.1-1 1.9-.9.9.1 1.6.8 1.8 1.6.4-.4 1-.6 1.6-.5 1.1.1 1.9 1 1.9 2.1v5.3c0 4.4-3.3 8-7.8 8h-2.1c-2.5 0-4.8-1.2-6.2-3.3L3 18.6c-.6-.9-.4-2.1.5-2.7.8-.5 1.9-.4 2.5.4l1.2 1.5V3.5c0-1.1.9-2 2-2z"
          fill="#fff"
          stroke={C.ink}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** Outlined rounded pill word that springs in. */
export function Pill({ children, delay, fill = "#ffe8ef", size = 120, rotate = 0 }: { children: React.ReactNode; delay: number; fill?: string; size?: number; rotate?: number }) {
  const s = useSpring(delay, { damping: 11, stiffness: 160 });
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        height: size,
        padding: `0 ${size * 0.32}px`,
        borderRadius: size,
        border: `${Math.max(4, size * 0.045)}px solid ${C.ink}`,
        background: fill,
        fontSize: size * 0.62,
        fontWeight: 700,
        letterSpacing: -size * 0.02,
        color: C.ink,
        transform: `scale(${s}) rotate(${(1 - s) * 12 + rotate}deg)`,
        opacity: Math.min(1, s * 2)
      }}
    >
      {children}
    </div>
  );
}

/** A floating white UI card with soft shadow that drifts gently. */
export function FloatCard({ children, x, y, delay = 0, drift = 14, rotate = 0, width, style }: { children: React.ReactNode; x: number; y: number; delay?: number; drift?: number; rotate?: number; width?: number; style?: React.CSSProperties }) {
  const frame = useCurrentFrame();
  const s = useSpring(delay, { damping: 16, stiffness: 110 });
  const bob = Math.sin((frame + delay * 7) / 18) * drift * 0.5;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        background: "#fff",
        borderRadius: 28,
        padding: "22px 26px",
        boxShadow: "0 30px 60px rgba(90,60,80,.14), 0 4px 12px rgba(90,60,80,.06)",
        transform: `translateY(${(1 - s) * 80 + bob}px) rotate(${rotate}deg) scale(${0.9 + s * 0.1})`,
        opacity: s,
        ...style
      }}
    >
      {children}
    </div>
  );
}

/** Four-point sparkle (the Dayora mark) as an extrudable shape. */
export const sparkleShape = (() => {
  const s = new THREE.Shape();
  const r = 1;
  const k = 0.18; // waist
  s.moveTo(0, r);
  s.quadraticCurveTo(k, k, r, 0);
  s.quadraticCurveTo(k, -k, 0, -r);
  s.quadraticCurveTo(-k, -k, -r, 0);
  s.quadraticCurveTo(-k, k, 0, r);
  return s;
})();

export function Sparkle3D({ rotationY, scale = 1, color = "#f4a4b7", position = [0, 0, 0] }: { rotationY: number; scale?: number; color?: string; position?: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[0.15, rotationY, 0]} scale={scale}>
      <extrudeGeometry args={[sparkleShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.12, bevelSegments: 8, curveSegments: 32 }]} />
      <meshPhysicalMaterial color={color} roughness={0.18} metalness={0.15} clearcoat={1} clearcoatRoughness={0.1} iridescence={0.7} iridescenceIOR={1.4} sheen={0.6} sheenColor="#b39be8" />
    </mesh>
  );
}

export function Wordmark({ size = 120, color = C.ink }: { size?: number; color?: string }) {
  return (
    <span style={{ fontFamily: sans, fontWeight: 700, fontSize: size, letterSpacing: -size * 0.055, color }}>
      dayora<span style={{ color: "#e58da6" }}>.</span>
    </span>
  );
}
