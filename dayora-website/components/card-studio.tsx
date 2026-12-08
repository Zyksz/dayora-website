"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "motion/react";
import { Mail, MousePointerClick, Send, Layers, PanelsTopLeft, Sparkles } from "lucide-react";
import type { CardTemplate } from "@/components/three/popup-card";

const PopupCardCanvas = dynamic(() => import("@/components/three/popup-card"), {
  ssr: false,
  loading: () => <div className="card-canvas-loading">Folding your card…</div>
});

export const cardTemplates: CardTemplate[] = [
  { id: "birthday", title: "Happy birthday!", message: "Another trip around the sun — make it your sweetest yet.", cover: ["#f6a6b8", "#c7a6f0"], inside: "#fff8f4", accent: "#d97891", pop: "balloons" },
  { id: "cake", title: "Make a wish", message: "Candles lit, cake ready. Today is all about you.", cover: ["#ffcf9e", "#f4a4b7"], inside: "#fffaf2", accent: "#e2794f", pop: "cake" },
  { id: "love", title: "Three years of us", message: "Every ordinary day is better because it's with you.", cover: ["#e9879b", "#a98be0"], inside: "#fff6f8", accent: "#d6567f", pop: "hearts" },
  { id: "congrats", title: "You did it!", message: "So proud of you. Here's to the next big adventure.", cover: ["#8fd0b0", "#a7c8f2"], inside: "#f6fbf8", accent: "#5f9a59", pop: "stars" }
];

const types = [
  { icon: PanelsTopLeft, label: "Flat" },
  { icon: Layers, label: "Folded" },
  { icon: Mail, label: "Envelope" },
  { icon: Sparkles, label: "3D pop-up" }
];

export function CardStudio({ id = "cards" }: { id?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.55 });
  const [template, setTemplate] = useState(cardTemplates[0]);
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Mount WebGL only once the section is near, and open the card the first time it's seen.
  useEffect(() => {
    if (inView) setMounted(true);
    if (inView && !touched) setOpen(true);
  }, [inView, touched]);

  return (
    <section className="card-section section" id={id}>
      <div className="card-layout">
        <div className="card-copy">
          <div className="eyebrow"><span className="eyebrow-spark">✳</span> NEW · CARD STUDIO</div>
          <h2>Cards that pop.<br /><span className="serif-italic">Literally.</span></h2>
          <p>Design flat, folded, envelope and 3D pop-up cards for every occasion, then send a link that opens with a flourish.</p>
          <div className="card-types">
            {types.map((t) => {
              const Icon = t.icon;
              return <span key={t.label}><Icon size={15} /> {t.label}</span>;
            })}
          </div>
          <div className="card-templates" role="radiogroup" aria-label="Card templates">
            {cardTemplates.map((t) => (
              <button
                key={t.id}
                role="radio"
                aria-checked={template.id === t.id}
                aria-label={t.title}
                className={template.id === t.id ? "active" : ""}
                style={{ background: `linear-gradient(135deg, ${t.cover[0]}, ${t.cover[1]})` }}
                onClick={() => { setTemplate(t); setTouched(true); setOpen(false); setTimeout(() => setOpen(true), 450); }}
              >
                <span>{t.title}</span>
              </button>
            ))}
          </div>
          <div className="card-actions">
            <button type="button" className="button button-dark" onClick={() => { setTouched(true); setOpen((o) => !o); }}>
              {open ? "Close the card" : "Open the card"} <MousePointerClick size={16} />
            </button>
            <span className="card-send"><Send size={14} /> dayora.app/c/8f2k</span>
          </div>
        </div>

        <motion.div
          ref={stage}
          className="card-stage"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          onClick={() => { setTouched(true); setOpen((o) => !o); }}
          role="button"
          aria-label={open ? "Close the 3D card" : "Open the 3D card"}
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setTouched(true); setOpen((o) => !o); } }}
        >
          <div className="card-stage-glow" />
          {mounted ? <PopupCardCanvas template={template} open={open} /> : <div className="card-canvas-loading">Folding your card…</div>}
          <span className="card-stage-hint">Click the card to {open ? "close" : "open"} it</span>
        </motion.div>
      </div>
    </section>
  );
}
