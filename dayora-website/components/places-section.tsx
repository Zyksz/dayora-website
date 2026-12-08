"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { MapPinned, Footprints, Clock, Navigation } from "lucide-react";

const stops = [
  { x: 70, y: 300, emoji: "☕", name: "Morning coffee", time: "9:00", note: "Where we had our first date" },
  { x: 230, y: 170, emoji: "🌳", name: "Botanic garden", time: "10:30", note: "Picnic under the big tree" },
  { x: 410, y: 250, emoji: "🖼️", name: "Little gallery", time: "13:00", note: "Free entry on Sundays" },
  { x: 560, y: 110, emoji: "🍜", name: "Night market", time: "18:30", note: "Grab the famous noodles" }
];

const route = "M70 300 C 120 220, 170 160, 230 170 S 350 300, 410 250 S 500 90, 560 110";

export function PlacesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "center 45%"] });
  const draw = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);

  return (
    <section className="places-section section" id="places">
      <div className="places-layout">
        <div className="places-copy">
          <div className="eyebrow"><span className="eyebrow-spark">✳</span> PLACES &amp; JOURNEYS</div>
          <h2>Pin the places that<br /><span className="serif-italic">stay with you.</span></h2>
          <p>Save meaningful spots, search for new ones and turn them into a lovely city walk — Dayora draws the route and keeps the timings tidy.</p>
          <ul className="places-stops">
            {stops.map((s, i) => (
              <li key={s.name} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className={hover === i ? "active" : ""}>
                <span className="places-stop-emoji">{s.emoji}</span>
                <span><b>{s.name}</b><small>{s.note}</small></span>
                <span className="places-stop-time"><Clock size={12} /> {s.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="places-map" ref={ref}>
          <svg viewBox="0 0 630 400" role="img" aria-label="A city walk route with four stops">
            <defs>
              <pattern id="streets" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
                <path d="M0 30 H60 M30 0 V60" stroke="#efe6e1" strokeWidth="7" />
              </pattern>
              <linearGradient id="routeGrad" x1="0" x2="1">
                <stop offset="0" stopColor="#f08d72" />
                <stop offset="0.5" stopColor="#d97891" />
                <stop offset="1" stopColor="#9985e8" />
              </linearGradient>
            </defs>
            <rect width="630" height="400" rx="28" fill="#fbf7f4" />
            <rect width="630" height="400" rx="28" fill="url(#streets)" />
            <path d="M-10 360 C 120 330, 220 390, 330 350 S 520 300, 640 340 L640 410 L-10 410Z" fill="#dcebf4" />
            <ellipse cx="240" cy="160" rx="85" ry="55" fill="#e2f1e4" />
            <path d={route} fill="none" stroke="#e8dcd6" strokeWidth="10" strokeLinecap="round" />
            <motion.path d={route} fill="none" stroke="url(#routeGrad)" strokeWidth="6" strokeLinecap="round" style={{ pathLength: draw }} />
            {stops.map((s, i) => (
              <g key={s.name} transform={`translate(${s.x} ${s.y})`} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className={`map-pin ${hover === i ? "active" : ""}`}>
                <circle r="24" fill="#fff" stroke={hover === i ? "#d97891" : "#f1e3de"} strokeWidth="3" />
                <text textAnchor="middle" dominantBaseline="central" fontSize="22">{s.emoji}</text>
                <g transform="translate(0 -44)" className="map-pin-label">
                  <rect x="-62" y="-16" width="124" height="28" rx="14" fill="#29252d" />
                  <text textAnchor="middle" dominantBaseline="central" y="-2" fontSize="11" fill="#fff" fontWeight="700">{s.time} · {s.name}</text>
                </g>
              </g>
            ))}
          </svg>
          <div className="places-chip places-chip-a"><Footprints size={14} /> 4.2 km · 4 stops</div>
          <div className="places-chip places-chip-b"><Navigation size={14} /> Route ready</div>
          <div className="places-chip places-chip-c"><MapPinned size={14} /> 12 memories pinned nearby</div>
        </div>
      </div>
    </section>
  );
}
