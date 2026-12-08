import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Environment, Lightformer, ContactShadows } from "@react-three/drei";
import { Heart, Users, CalendarCheck, Gift, Send, Sparkles, Palette, Check, MapPin, Clock } from "lucide-react";
import { CardModel, CARD_W } from "@/components/three/popup-card";
import { CssPhone3D } from "./CssPhone3D";
import { cardTemplates } from "@/lib/card-templates";
import { C, Cursor, FloatCard, Pill, Scene, Sky, Sparkle3D, Wordmark, serif, tween, useSpring } from "./kit";

function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[6, 8, 10]} intensity={1.4} />
      <Environment resolution={256}>
        <Lightformer intensity={2.2} position={[0, 6, 8]} scale={[12, 4, 1]} color="#fff3f6" />
        <Lightformer intensity={1.6} position={[-8, 0, 4]} rotation-y={Math.PI / 2} scale={[10, 6, 1]} color="#f4c2d2" />
        <Lightformer intensity={1.4} position={[8, -2, 4]} rotation-y={-Math.PI / 2} scale={[10, 6, 1]} color="#cfc2f5" />
      </Environment>
    </>
  );
}

const kicker: React.CSSProperties = { fontSize: 22, fontWeight: 700, letterSpacing: 4, color: "#b06d80", textTransform: "uppercase" };
const h2: React.CSSProperties = { fontSize: 96, fontWeight: 600, letterSpacing: -4.5, lineHeight: 1.02, margin: "22px 0 0" };
const italic: React.CSSProperties = { fontFamily: serif, fontStyle: "italic", fontWeight: 500, color: "#d77f98", letterSpacing: -3 };

function Rise({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const frame = useCurrentFrame();
  const t = tween(frame, [delay, delay + 16], [0, 1]);
  return <div style={{ opacity: t, transform: `translateY(${(1 - t) * 40}px)`, ...style }}>{children}</div>;
}

/* 1 ─ Logo reveal */
export function IntroScene({ duration }: { duration: number }) {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const pop = useSpring(4, { damping: 12, stiffness: 90 });
  const slide = tween(frame, [34, 52], [0, 1]);
  return (
    <Scene duration={duration} bg="radial-gradient(circle at 50% 40%, #fff3f6 0%, #fbe1ea 45%, #e9defc 100%)">
      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 9], fov: 30 }}>
          <StudioLights />
          <Sparkle3D rotationY={(1 - pop) * Math.PI * 2.5 + frame * 0.02} scale={0.82 * pop} position={[-2.25 * slide, 0.2, 0]} color="#f6a9bf" />
        </ThreeCanvas>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `translateX(${130 + (1 - slide) * 60}px)`, opacity: slide, marginTop: -10 }}>
          <Wordmark size={190} />
        </div>
        <div style={{ position: "absolute", top: 790, opacity: tween(frame, [50, 66], [0, 1]), transform: `translateY(${tween(frame, [50, 66], [24, 0])}px)`, fontSize: 44, color: "#6d6670" }}>
          Every moment deserves to be <span style={italic}>remembered.</span>
        </div>
      </AbsoluteFill>
    </Scene>
  );
}

/* 2 ─ Kinetic pill typography */
export function PillsScene({ duration }: { duration: number }) {
  return (
    <Scene duration={duration} bg="#eaf3ff">
      <Sky />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 26, flexDirection: "column" }}>
        <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
          <Pill delay={0} fill="#fff4b8" size={150}>MAKE</Pill>
          <Pill delay={5} fill="#ffe1ea" size={150} rotate={-3}>ROOM</Pill>
          <Pill delay={10} fill="#fff" size={150}>💗</Pill>
        </div>
        <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
          <Pill delay={15} fill="#e9e1ff" size={150}>FOR</Pill>
          <Pill delay={20} fill="#fff4b8" size={150} rotate={2}>WHAT</Pill>
          <Pill delay={25} fill="#dff3e7" size={150}>MATTERS</Pill>
          <Pill delay={30} fill="#fff" size={150}>✨</Pill>
        </div>
      </AbsoluteFill>
    </Scene>
  );
}

/* 3 ─ Special days: 3D phone + ticking countdown */
export function CountdownScene({ duration }: { duration: number }) {
  const frame = useCurrentFrame();
  const spin = useSpring(0, { damping: 15, stiffness: 70 });
  const days = Math.round(interpolate(frame, [20, 62], [42, 18], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
  return (
    <Scene duration={duration} bg="linear-gradient(135deg, #fff6f1 0%, #fde7ee 60%, #f1ecff 100%)">
      <div style={{ position: "absolute", width: 900, height: 900, left: 60, top: 90, borderRadius: "50%", background: "radial-gradient(circle, #f8d2dc 0%, rgba(248,210,220,0) 70%)" }} />
      <div style={{ position: "absolute", left: 300, top: 120 + Math.sin(frame / 20) * 10 }}>
        <CssPhone3D rotateY={-70 + spin * 58 + Math.sin(frame / 30) * 3} rotateX={6} rotateZ={2} zoom={1.62} />
      </div>
      <div style={{ position: "absolute", left: 300, top: 975, width: 430, height: 50, borderRadius: "50%", background: "rgba(122,85,102,.28)", filter: "blur(22px)" }} />
      <div style={{ position: "absolute", left: 1010, top: 250, width: 820 }}>
        <Rise delay={8}><div style={kicker}>✳ Special days &amp; countdowns</div></Rise>
        <Rise delay={12}><h2 style={h2}>Never miss a<br /><span style={italic}>reason to celebrate.</span></h2></Rise>
      </div>
      <FloatCard x={1010} y={640} delay={22} width={360}>
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: 2, color: "#a07a88" }}>CHRISTMAS DAY 🎄</div>
        <div style={{ fontSize: 110, fontWeight: 700, letterSpacing: -5, color: C.rose, lineHeight: 1.05 }}>{days}</div>
        <div style={{ fontSize: 22, color: C.muted }}>days to go</div>
        <div style={{ height: 8, borderRadius: 8, background: "#f2cbd5", marginTop: 16 }}><div style={{ width: `${tween(frame, [20, 62], [20, 68])}%`, height: "100%", borderRadius: 8, background: "#d9859d" }} /></div>
      </FloatCard>
      <FloatCard x={1420} y={700} delay={30} width={400} rotate={2}>
        {[["💐", "Mum's birthday", "Sat · Dec 12"], ["☕", "Coffee date", "Sun · Dec 13"]].map(([e, t, d]) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 0" }}>
            <span style={{ fontSize: 34, width: 60, height: 60, display: "grid", placeItems: "center", background: "#fae8eb", borderRadius: 18 }}>{e}</span>
            <span><b style={{ fontSize: 24 }}>{t}</b><br /><span style={{ fontSize: 18, color: C.muted }}>{d}</span></span>
          </div>
        ))}
      </FloatCard>
      <Cursor path={[{ f: 40, x: 1500, y: 560 }, { f: 64, x: 1150, y: 760 }, { f: 84, x: 1560, y: 760 }]} clicks={[66, 86]} />
    </Scene>
  );
}

/* 4 ─ Serif headline over floating cards (dark colour field) */
export function HeadlineScene({ duration }: { duration: number }) {
  const frame = useCurrentFrame();
  const draw = tween(frame, [26, 56], [1, 0]);
  const cards = [
    { x: 120, y: 120, e: "🎂", t: "Mia turns 7", d: "in 3 days", delay: 4 },
    { x: 1420, y: 150, e: "💍", t: "1,072 days", d: "together", delay: 8 },
    { x: 180, y: 760, e: "📍", t: "12 places", d: "pinned this year", delay: 12 },
    { x: 1380, y: 770, e: "🌷", t: "Spring picnic", d: "06 days to go", delay: 16 }
  ];
  return (
    <Scene duration={duration} bg="#29252d">
      <div style={{ position: "absolute", width: 1000, height: 1000, left: -300, top: -400, borderRadius: "50%", background: "radial-gradient(circle, rgba(217,120,145,.35), transparent 70%)" }} />
      <div style={{ position: "absolute", width: 900, height: 900, right: -250, bottom: -420, borderRadius: "50%", background: "radial-gradient(circle, rgba(167,152,232,.35), transparent 70%)" }} />
      {cards.map((c) => (
        <FloatCard key={c.t} x={c.x + Math.sin((frame + c.delay * 9) / 25) * 10} y={c.y} delay={c.delay} width={330}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 40, width: 72, height: 72, display: "grid", placeItems: "center", background: "#fdf0f3", borderRadius: 20 }}>{c.e}</span>
            <span><b style={{ fontSize: 28 }}>{c.t}</b><br /><span style={{ fontSize: 20, color: C.muted }}>{c.d}</span></span>
          </div>
        </FloatCard>
      ))}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", color: "#fff" }}>
        <Rise delay={2}><div style={{ fontFamily: serif, fontSize: 108, lineHeight: 1.08, letterSpacing: -3 }}>Every moment deserves</div></Rise>
        <Rise delay={10}>
          <div style={{ fontFamily: serif, fontSize: 108, lineHeight: 1.08, letterSpacing: -3, position: "relative" }}>
            to be <span style={{ fontStyle: "italic", color: "#f0a9bd", position: "relative" }}>
              remembered.
              <svg viewBox="0 0 600 160" style={{ position: "absolute", left: -40, top: -18, width: "calc(100% + 80px)", height: "calc(100% + 36px)", overflow: "visible" }}>
                <path d="M30 90 C 40 20, 520 5, 575 70 C 610 120, 200 160, 60 120 C 20 105, 40 70, 90 60" fill="none" stroke="#f4a4b7" strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={draw} />
              </svg>
            </span>
          </div>
        </Rise>
      </AbsoluteFill>
    </Scene>
  );
}

/* 5 ─ Theme Studio */
const palettes = [
  { name: "Peachy keen", bg: "#FFF0E9", accent: "#F08D72", text: "#563A34" },
  { name: "Lilac daydream", bg: "#F0ECFF", accent: "#9985E8", text: "#40365F" },
  { name: "Mint condition", bg: "#E7F6EE", accent: "#67B995", text: "#294C3D" },
  { name: "Berry sweet", bg: "#FCEAF1", accent: "#D9789A", text: "#65394A" }
];

export function ThemesScene({ duration }: { duration: number }) {
  const frame = useCurrentFrame();
  const clicks = [28, 50, 72];
  const active = clicks.filter((c) => frame >= c + 3).length;
  const p = palettes[active];
  const tilt = Math.sin(frame / 22) * 6;
  const swatchX = (i: number) => 1290 + i * 96;
  return (
    <Scene duration={duration} bg="#f7f4ff">
      <div style={{ position: "absolute", left: 120, top: 170, width: 640 }}>
        <Rise delay={2}><div style={kicker}>✳ Theme Studio</div></Rise>
        <Rise delay={6}><h2 style={h2}>A little more<br /><span style={italic}>you</span> in<br />every pixel.</h2></Rise>
      </div>
      <div style={{ position: "absolute", left: 800, top: 110, perspective: 1600 }}>
        <div style={{ width: 430, padding: "40px 38px 30px", borderRadius: 44, background: p.bg, color: p.text, boxShadow: "0 50px 100px rgba(119,105,157,.22)", transform: `rotateY(${-14 + tilt}deg) rotateX(6deg) rotate(2deg)`, transition: "none" }}>
          <div style={{ fontSize: 13, letterSpacing: 2, opacity: 0.65, fontWeight: 700 }}>A LITTLE SPACE OF YOURS</div>
          <div style={{ fontSize: 36, fontWeight: 700, margin: "8px 0 26px" }}>My Dayora <span style={{ color: C.rose }}>✳</span></div>
          <div style={{ background: "#fff", color: "#44343A", borderRadius: 30, padding: 28 }}>
            <div style={{ fontSize: 13, letterSpacing: 1.5, color: "#9b8790", fontWeight: 700 }}>UPCOMING MOMENT</div>
            <div style={{ fontSize: 86, textAlign: "center", padding: "10px 0" }}>🌷</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>Spring picnic</div>
            <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: -2, color: p.accent, marginTop: 14 }}>06 <span style={{ fontSize: 18, color: "#9c9297", letterSpacing: 0 }}>days to go</span></div>
            <div style={{ background: p.accent, color: "#fff", borderRadius: 16, padding: "16px 20px", fontSize: 18, fontWeight: 700, marginTop: 14 }}>See the plan ↗</div>
          </div>
        </div>
      </div>
      <FloatCard x={1240} y={620} delay={8} width={460} rotate={-2}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, fontWeight: 700 }}><span style={{ display: "flex", gap: 10, alignItems: "center" }}><Palette size={24} /> Pick a feeling</span><span style={{ fontSize: 13, color: "#b1a9b3", letterSpacing: 1 }}>LIVE PREVIEW</span></div>
        <div style={{ display: "flex", gap: 22, margin: "22px 0 14px" }}>
          {palettes.map((s, i) => (
            <div key={s.name} style={{ width: 70, height: 70, borderRadius: "50%", background: s.bg, border: "2px solid #eee", display: "grid", placeItems: "center", position: "relative", outline: i === active ? `4px solid ${C.ink}` : "none", outlineOffset: 4 }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: s.accent, display: "grid", placeItems: "center", color: "#fff" }}>{i === active && <Check size={18} />}</span>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 22, fontWeight: 700 }}>{p.name}</div>
      </FloatCard>
      <Cursor path={[{ f: 10, x: 1700, y: 960 }, { f: 26, x: swatchX(1) - 4, y: 712 }, { f: 48, x: swatchX(2) - 4, y: 712 }, { f: 70, x: swatchX(3) - 4, y: 712 }, { f: 90, x: swatchX(3) + 60, y: 820 }]} clicks={clicks} />
    </Scene>
  );
}

/* 6 ─ Shared spaces */
export function TogetherScene({ duration }: { duration: number }) {
  const frame = useCurrentFrame();
  const family = frame >= 58;
  const count = Math.round(tween(frame, [10, 46], [0, 1072]));
  const swap = tween(frame, [58, 66], [0, 1]);
  return (
    <Scene duration={duration} bg="#fff8f4">
      <div style={{ position: "absolute", left: 120, top: 220, width: 700 }}>
        <Rise delay={2}><div style={kicker}>✳ Better, together</div></Rise>
        <Rise delay={6}><h2 style={h2}>Some moments are<br /><span style={italic}>made to be shared.</span></h2></Rise>
        <Rise delay={14} style={{ marginTop: 50, display: "inline-flex", gap: 6, padding: 8, borderRadius: 999, background: "#f7efec" }}>
          {["💞 Couple", "🏡 Family", "🎉 Friends"].map((t, i) => (
            <span key={t} style={{ padding: "16px 26px", borderRadius: 999, fontSize: 26, fontWeight: 700, background: (family ? i === 1 : i === 0) ? "#fff" : "transparent", boxShadow: (family ? i === 1 : i === 0) ? "0 6px 16px rgba(160,112,127,.18)" : "none", color: (family ? i === 1 : i === 0) ? C.ink : "#7c7079" }}>{t}</span>
          ))}
        </Rise>
      </div>
      <FloatCard x={1000} y={160} delay={6} width={800} drift={8} rotate={1} style={{ background: "#fff8f5", border: "2px solid #f4eae5", padding: 44 }}>
        <div style={{ opacity: 1 - swap * (swap < 1 ? 0.6 : 0) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><div style={{ fontSize: 15, letterSpacing: 2, color: "#a18b90", fontWeight: 700 }}>YOUR LITTLE UNIVERSE</div><div style={{ fontSize: 46, fontWeight: 700, marginTop: 6 }}>{family ? "The Tan family" : "Our space"} <span style={{ color: C.rose }}>♡</span></div></div>
            <div style={{ display: "flex" }}>{(family ? ["M", "D", "A", "L"] : ["J", "M"]).map((a, i) => <span key={a} style={{ width: 62, height: 62, marginLeft: -12, borderRadius: "50%", border: "4px solid #fff8f5", display: "grid", placeItems: "center", fontSize: 22, fontWeight: 700, background: ["#f2c6b8", "#d8c9ef", "#f3d9a9", "#d7e8d8"][i], transform: `scale(${tween(frame, [8 + i * 4, 18 + i * 4], [0, 1])})` }}>{a}</span>)}</div>
          </div>
          <div style={{ background: "#fff", borderRadius: 28, padding: 26, display: "flex", alignItems: "center", gap: 24, marginTop: 30 }}>
            <span style={{ fontSize: 52, width: 104, height: 104, display: "grid", placeItems: "center", background: "#f7e4e2", borderRadius: 24 }}>{family ? "🎂" : "🌅"}</span>
            <div style={{ flex: 1 }}><div style={{ fontSize: 15, letterSpacing: 1.5, color: "#b28a92", fontWeight: 700 }}>{family ? "GRANDMA TURNS" : "TOGETHER FOR"}</div><div style={{ fontSize: 54, fontWeight: 700, letterSpacing: -1.5 }}>{family ? "80 years" : `${count.toLocaleString("en-US")} days`}</div><div style={{ fontSize: 18, color: "#9c9297" }}>{family ? "Party on Saturday, Feb 8" : "Three years on January 14"}</div></div>
            <Heart size={40} fill="#E9879B" color="#E9879B" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", margin: "34px 10px 10px", position: "relative" }}>
            <div style={{ position: "absolute", left: "12%", top: 12, height: 4, width: `${tween(frame, [20, 50], [0, 76])}%`, background: "linear-gradient(90deg,#f4a4b7,#b39be8)", borderRadius: 4 }} />
            {(family ? ["Lily born", "New house", "Bali", "Grandma 80"] : ["First date", "Moved in", "Paris trip", "3 years"]).map((t, i) => (
              <div key={t} style={{ display: "grid", justifyItems: "center", gap: 12, opacity: tween(frame, [22 + i * 6, 30 + i * 6], [0, 1]) }}>
                <i style={{ width: 28, height: 28, borderRadius: "50%", background: i === 3 ? "#e49ab0" : "#fff", border: "5px solid #e49ab0", position: "relative" }} />
                <span style={{ fontSize: 18, color: "#8f8388" }}>{t}</span>
              </div>
            ))}
          </div>
          {[{ I: CalendarCheck, t: family ? "Grandma's 80th" : "Anniversary dinner", m: family ? "Feb 8 · Dad is hosting" : "Jan 14 · 7:00 PM", s: "Planned" }, { I: Gift, t: family ? "School concert" : "Pick up a surprise", m: family ? "Feb 2 · 4:30 PM" : "Jan 12 · Jamie", s: "Done ✓" }].map(({ I, t, m, s }) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 4px", borderBottom: "2px solid #f0e7e3" }}>
              <span style={{ width: 60, height: 60, borderRadius: 18, display: "grid", placeItems: "center", background: "#fbe8ed", color: "#d77f98" }}><I size={28} /></span>
              <span style={{ flex: 1 }}><b style={{ fontSize: 22 }}>{t}</b><br /><span style={{ fontSize: 17, color: "#a49a9e" }}>{m}</span></span>
              <span style={{ background: s === "Planned" ? "#f9e8eb" : "#e9f5ed", color: s === "Planned" ? "#c47a8e" : "#6ba584", padding: "8px 16px", borderRadius: 99, fontSize: 16, fontWeight: 600 }}>{s}</span>
            </div>
          ))}
          <div style={{ display: "flex", gap: 10, alignItems: "center", paddingTop: 22, color: "#a1979b", fontSize: 18 }}><Users size={22} /> {family ? "5 members · shared calendar" : "Just the two of you"}</div>
        </div>
      </FloatCard>
      <Cursor path={[{ f: 30, x: 700, y: 880 }, { f: 54, x: 425, y: 660 }, { f: 80, x: 520, y: 760 }]} clicks={[56]} />
    </Scene>
  );
}

/* 7 ─ Memories & places: map pan + flying polaroids */
const route = "M180 700 C 360 520, 520 380, 720 420 S 1060 720, 1240 600 S 1520 260, 1760 320";
const pins = [
  { x: 180, y: 700, e: "☕", t: "9:00 · Morning coffee" },
  { x: 720, y: 420, e: "🌳", t: "10:30 · Botanic garden" },
  { x: 1240, y: 600, e: "🖼️", t: "13:00 · Little gallery" },
  { x: 1760, y: 320, e: "🍜", t: "18:30 · Night market" }
];

export function MemoriesScene({ duration }: { duration: number }) {
  const frame = useCurrentFrame();
  const pan = tween(frame, [0, duration], [0, 1], Easing.inOut(Easing.quad));
  const draw = tween(frame, [6, 50], [1, 0]);
  const polaroids = [
    { e: "🌊", t: "A day by the sea", bg: "#dcebf0", x: 1280, y: 560, r: 8, d: 44 },
    { e: "🍓", t: "The slow Sunday", bg: "#f9dfe3", x: 1460, y: 600, r: -6, d: 52 },
    { e: "🎂", t: "Another candle", bg: "#f7eacb", x: 1620, y: 540, r: 5, d: 60 }
  ];
  return (
    <Scene duration={duration} bg="#fbf7f4">
      <AbsoluteFill style={{ transform: `scale(${1.22 - pan * 0.12}) translateX(${-60 + pan * 60}px)` }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <defs>
            <pattern id="streets" width="140" height="140" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><path d="M0 70 H140 M70 0 V140" stroke="#efe6e1" strokeWidth="16" /></pattern>
            <linearGradient id="rg" x1="0" x2="1"><stop offset="0" stopColor="#f08d72" /><stop offset=".5" stopColor="#d97891" /><stop offset="1" stopColor="#9985e8" /></linearGradient>
          </defs>
          <rect width="1920" height="1080" fill="url(#streets)" />
          <path d="M-20 960 C 400 880, 700 1020, 1000 940 S 1600 860, 1960 920 L1960 1100 L-20 1100Z" fill="#dcebf4" />
          <ellipse cx="720" cy="420" rx="230" ry="150" fill="#e2f1e4" />
          <path d={route} fill="none" stroke="#e8dcd6" strokeWidth="26" strokeLinecap="round" />
          <path d={route} fill="none" stroke="url(#rg)" strokeWidth="14" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={draw} />
          {pins.map((p, i) => {
            const s = tween(frame, [10 + i * 10, 20 + i * 10], [0, 1], Easing.out(Easing.back(2)));
            return (
              <g key={p.t} transform={`translate(${p.x} ${p.y}) scale(${s})`}>
                <circle r="52" fill="#fff" stroke="#f1e3de" strokeWidth="6" />
                <text textAnchor="middle" dominantBaseline="central" fontSize="48">{p.e}</text>
                <g transform="translate(0 -96)"><rect x="-150" y="-30" width="300" height="56" rx="28" fill={C.ink} /><text textAnchor="middle" dominantBaseline="central" y="-2" fontSize="24" fill="#fff" fontWeight="700">{p.t}</text></g>
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 100, top: 90 }}>
        <Rise delay={2}><div style={{ display: "inline-flex", gap: 12, alignItems: "center", background: "#fff", borderRadius: 999, padding: "18px 30px", fontSize: 30, fontWeight: 700, boxShadow: "0 20px 40px rgba(107,85,133,.14)" }}><MapPin size={30} color={C.rose} /> Places, journeys &amp; memories</div></Rise>
        <Rise delay={8}><div style={{ display: "inline-flex", gap: 10, alignItems: "center", marginTop: 16, background: C.ink, color: "#fff", borderRadius: 999, padding: "14px 24px", fontSize: 22, fontWeight: 600 }}><Clock size={22} /> 4.2 km city walk · 4 stops</div></Rise>
      </div>
      {polaroids.map((p) => {
        const s = tween(frame, [p.d, p.d + 18], [0, 1], Easing.out(Easing.back(1.4)));
        return (
          <div key={p.t} style={{ position: "absolute", left: p.x, top: p.y, width: 250, background: "#fff", padding: "14px 14px 22px", boxShadow: "0 30px 50px rgba(104,75,67,.25)", transform: `translateY(${(1 - s) * 500}px) rotate(${p.r * s - 20 * (1 - s)}deg)`, opacity: s > 0 ? 1 : 0 }}>
            <div style={{ height: 200, display: "grid", placeItems: "center", background: p.bg, fontSize: 90 }}>{p.e}</div>
            <div style={{ fontFamily: serif, fontSize: 24, marginTop: 14 }}>{p.t}</div>
          </div>
        );
      })}
    </Scene>
  );
}

/* 8 ─ Card Studio: 3D pop-up card */
export function CardsScene({ duration }: { duration: number }) {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const progress = tween(frame, [12, 58], [0, 1], Easing.inOut(Easing.cubic));
  return (
    <Scene duration={duration} bg="linear-gradient(135deg, #fff4ee 0%, #fde3ea 55%, #efe6ff 100%)">
      <div style={{ position: "absolute", left: 120, top: 250, width: 640, zIndex: 2 }}>
        <Rise delay={2}><div style={kicker}>✳ New · Card Studio</div></Rise>
        <Rise delay={6}><h2 style={h2}>Cards that pop.<br /><span style={italic}>Literally.</span></h2></Rise>
        <Rise delay={14} style={{ display: "flex", gap: 14, marginTop: 44 }}>
          {["Flat", "Folded", "Envelope", "3D pop-up"].map((t, i) => (
            <span key={t} style={{ padding: "14px 22px", borderRadius: 999, fontSize: 22, fontWeight: 700, background: i === 3 ? C.ink : "#fff", color: i === 3 ? "#fff" : "#6b5f68", border: "2px solid #f1e5e1" }}>{t}</span>
          ))}
        </Rise>
      </div>
      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} camera={{ position: [0, 0.4, 11], fov: 38 }}>
          <StudioLights />
          <group position={[2.6 - CARD_W / 2, Math.sin(frame / 18) * 0.08, 0]}>
            <CardModel template={cardTemplates[0]} progress={progress} tilt={[0.1 + Math.sin(frame / 30) * 0.04, -0.25 + Math.sin(frame / 40) * 0.08]} />
          </group>
          <ContactShadows position={[2.6, -2.8, 0]} opacity={0.28} scale={14} blur={2.6} far={6} color="#7a5566" />
        </ThreeCanvas>
      </AbsoluteFill>
      <div style={{ position: "absolute", right: 140, bottom: 80, display: "inline-flex", gap: 10, alignItems: "center", background: "#fff", borderRadius: 999, padding: "14px 24px", fontSize: 22, fontWeight: 700, boxShadow: "0 16px 36px rgba(176,96,122,.18)", opacity: tween(frame, [56, 66], [0, 1]) }}>
        <Send size={22} color={C.rose} /> dayora.app/c/8f2k — sent with love
      </div>
    </Scene>
  );
}

/* 9 ─ AI sidekick */
const ask = "Plan a cosy anniversary day";
const reply = "Lovely! ☕ Slow breakfast where you met → 🌳 a walk in the botanic garden → 🍝 dinner at 7. Added to your shared calendar ✨";

export function AIScene({ duration }: { duration: number }) {
  const frame = useCurrentFrame();
  const typed = ask.slice(0, Math.round(tween(frame, [6, 28], [0, ask.length], Easing.linear)));
  const sent = frame >= 34;
  const answer = reply.slice(0, Math.round(tween(frame, [42, 76], [0, reply.length], Easing.linear)));
  return (
    <Scene duration={duration} bg="#f4efff">
      <div style={{ position: "absolute", left: 120, top: 260, width: 680 }}>
        <Rise delay={2}><div style={kicker}>✳ A helpful little sidekick</div></Rise>
        <Rise delay={6}><h2 style={h2}>Big ideas, minus<br /><span style={italic}>the blank-page panic.</span></h2></Rise>
      </div>
      <FloatCard x={960} y={140} delay={4} width={840} drift={6} style={{ background: "#fbf8ff", padding: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, paddingBottom: 26, borderBottom: "2px solid #e9e2f2" }}>
          <span style={{ width: 68, height: 68, borderRadius: 22, display: "grid", placeItems: "center", color: "#fff", background: "linear-gradient(135deg,#c5a9ed,#e7a3b8)" }}><Sparkles size={34} /></span>
          <span style={{ flex: 1 }}><b style={{ fontSize: 26 }}>Your Dayora sidekick</b><br /><span style={{ fontSize: 18, color: "#9a8fa3" }}>Here for the happy planning</span></span>
          <span style={{ width: 14, height: 14, borderRadius: "50%", background: "#70bb91", boxShadow: "0 0 0 8px rgba(112,187,145,.2)" }} />
        </div>
        <div style={{ minHeight: 470, padding: "30px 0 0" }}>
          <div style={{ display: "inline-block", background: "#fff", borderRadius: "26px 26px 26px 8px", padding: "20px 26px", fontSize: 24, color: "#62596a", boxShadow: "0 6px 18px rgba(83,67,109,.06)" }}>Hey! ✨ What are we dreaming up today?</div>
          {sent && <div style={{ marginLeft: "auto", width: "fit-content", marginTop: 22, background: "#a48bd1", color: "#fff", borderRadius: "26px 26px 8px 26px", padding: "20px 26px", fontSize: 24, transform: `scale(${tween(frame, [34, 42], [0.6, 1], Easing.out(Easing.back(2)))})`, transformOrigin: "right bottom" }}>{ask}</div>}
          {frame >= 40 && <div style={{ marginTop: 22, background: "#fff", borderRadius: "26px 26px 26px 8px", padding: "22px 26px", fontSize: 24, lineHeight: 1.6, color: "#4f4560", boxShadow: "0 6px 18px rgba(83,67,109,.06)", maxWidth: "92%" }}>{answer}<span style={{ color: "#a48bd1", opacity: frame % 16 < 8 ? 1 : 0 }}>▍</span></div>}
        </div>
        <div style={{ display: "flex", background: "#fff", border: "2px solid #ebe4f0", borderRadius: 22, padding: 10, alignItems: "center" }}>
          <span style={{ flex: 1, padding: "0 16px", fontSize: 22, color: "#655c6b" }}>{sent ? "" : typed}<span style={{ opacity: !sent && frame % 16 < 8 ? 1 : 0 }}>|</span></span>
          <span style={{ width: 64, height: 64, borderRadius: 18, display: "grid", placeItems: "center", color: "#fff", background: "#a48bd1" }}><Send size={28} /></span>
        </div>
      </FloatCard>
      <Cursor path={[{ f: 14, x: 1500, y: 980 }, { f: 30, x: 1720, y: 846 }, { f: 60, x: 1840, y: 960 }]} clicks={[32]} />
    </Scene>
  );
}

/* 10 ─ End card */
export function OutroScene({ duration }: { duration: number }) {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const reveal = tween(frame, [0, 16], [0, 140], Easing.out(Easing.cubic));
  const pop = useSpring(8, { damping: 12, stiffness: 100 });
  const press = frame >= 58 && frame < 66 ? 0.94 : 1;
  return (
    <Scene duration={duration} bg="linear-gradient(135deg,#ef9eac,#b39be8)">
      <AbsoluteFill style={{ background: C.cream, clipPath: `circle(${reveal}% at 50% 50%)` }}>
        <div style={{ position: "absolute", width: 1100, height: 1100, left: 410, top: -40, borderRadius: "50%", background: "radial-gradient(circle, #fbe1ea 0%, rgba(251,225,234,0) 65%)" }} />
        <AbsoluteFill>
          <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 9], fov: 30 }}>
            <StudioLights />
            <Sparkle3D rotationY={(1 - pop) * Math.PI * 2 + frame * 0.03} scale={0.55 * pop} position={[0, 1.15, 0]} />
          </ThreeCanvas>
        </AbsoluteFill>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 170, textAlign: "center" }}>
          <Rise delay={14}><Wordmark size={150} /></Rise>
          <Rise delay={20}><div style={{ fontSize: 40, color: "#6d6670", marginTop: 10 }}>Every moment deserves to be <span style={italic}>remembered.</span></div></Rise>
          <Rise delay={28} style={{ marginTop: 50 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 14, background: C.ink, color: "#fff", borderRadius: 999, padding: "26px 44px", fontSize: 30, fontWeight: 700, transform: `scale(${press})`, boxShadow: "0 20px 40px rgba(41,37,45,.25)" }}>
              Get early access <span style={{ color: C.pink }}>↗</span>
            </div>
          </Rise>
        </AbsoluteFill>
      </AbsoluteFill>
      <Cursor path={[{ f: 34, x: 1300, y: 1000 }, { f: 56, x: 1000, y: 838 }, { f: 86, x: 1060, y: 900 }]} clicks={[58]} />
    </Scene>
  );
}
