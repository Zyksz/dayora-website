"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Download, Palette, Sparkles, Upload, WandSparkles } from "lucide-react";
import TiltedCard, { TiltedCardLayer } from "@/components/reactbits/TiltedCard";

const palettes = [
  { name: "Peachy keen", bg: "#FFF0E9", accent: "#F08D72", text: "#563A34" },
  { name: "Lilac daydream", bg: "#F0ECFF", accent: "#9985E8", text: "#40365F" },
  { name: "Mint condition", bg: "#E7F6EE", accent: "#67B995", text: "#294C3D" },
  { name: "Berry sweet", bg: "#FCEAF1", accent: "#D9789A", text: "#65394A" }
];

const marketplace = [
  { name: "Sunday Market", by: "@ellie.makes", installs: "12.4k", bg: "linear-gradient(160deg,#ffe9d6,#ffd1c1)", accent: "#e2794f", emoji: "🧺", dark: false },
  { name: "Midnight Garden", by: "@noor", installs: "8.1k", bg: "linear-gradient(160deg,#2c2540,#4b3b6b)", accent: "#c7b5ff", emoji: "🌙", dark: true },
  { name: "Matcha Latte", by: "@kenji.design", installs: "21.7k", bg: "linear-gradient(160deg,#eaf4e1,#cfe6c4)", accent: "#5f9a59", emoji: "🍵", dark: false },
  { name: "Cherry Pop", by: "@ria", installs: "5.3k", bg: "linear-gradient(160deg,#ffe3ec,#ffbfd2)", accent: "#d6567f", emoji: "🍒", dark: false }
];

export function ThemeStudio() {
  const [active, setActive] = useState(0);
  const palette = palettes[active];

  return (
    <section className="theme-section section" id="themes">
      <div className="theme-layout">
        <motion.div
          className="theme-copy"
          initial={{ opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <div className="eyebrow"><span className="eyebrow-spark">✳</span> YOUR WORLD, YOUR WAY</div>
          <h2>A little more <span className="serif-italic">you</span> in every pixel.</h2>
          <p>Soft pastels? Bold and bright? A different vibe for every season? Make Dayora feel like your corner of the world.</p>
          <div className="theme-benefits">
            <div><span className="benefit-check"><Check size={14} /></span><span><b>Make it yours</b><small>Play with colours, cards, fonts and layouts.</small></span></div>
            <div><span className="benefit-check"><Check size={14} /></span><span><b>Bring your own style</b><small>Export and import .dayora theme files.</small></span></div>
            <div><span className="benefit-check"><Check size={14} /></span><span><b>Share the happy</b><small>Discover and swap community creations.</small></span></div>
          </div>
          <a href="#get-started" className="button button-dark">Explore the Theme Studio <WandSparkles size={16} /></a>
        </motion.div>

        <motion.div
          className="theme-demo-wrap"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="theme-demo" style={{ background: palette.bg, color: palette.text }}>
            <div className="theme-demo-header">
              <div><span className="theme-demo-kicker">A LITTLE SPACE OF YOURS</span><h3>My Dayora <span>✳</span></h3></div>
              <div className="theme-avatar">A</div>
            </div>
            <div className="theme-demo-card" style={{ background: "#fff", color: "#44343A" }}>
              <div className="theme-demo-card-top"><span>UPCOMING MOMENT</span><span>♡</span></div>
              <div className="theme-demo-illustration">🌷</div>
              <strong>Spring picnic</strong>
              <div className="theme-demo-date">A little sunshine with favourite people</div>
              <div className="theme-demo-count" style={{ color: palette.accent }}>06 <small>days to go</small></div>
              <div className="theme-demo-button" style={{ background: palette.accent }}>See the plan <span>↗</span></div>
            </div>
            <div className="theme-demo-bottom">
              <span>✿ Today</span><span>♡ People</span><span>▦ Calendar</span>
            </div>
          </div>
          <div className="palette-picker">
            <div className="palette-heading"><span><Palette size={16} /> Pick a feeling</span><small>LIVE PREVIEW</small></div>
            <div className="palette-options">
              {palettes.map((item, index) => (
                <button
                  key={item.name}
                  className={`palette-swatch ${active === index ? "selected" : ""}`}
                  style={{ background: item.bg }}
                  onClick={() => setActive(index)}
                  aria-label={`Preview ${item.name} theme`}
                  aria-pressed={active === index}
                >
                  <span style={{ background: item.accent }} />
                  {active === index && <Check size={13} />}
                </button>
              ))}
            </div>
            <div className="palette-selected">{palette.name}<span>Tap a palette to try it</span></div>
          </div>
          <div className="upload-sticker"><Upload size={16} /><span>YOUR THEME<br /><b>YOUR RULES</b></span></div>
          <div className="sparkle-sticker"><Sparkles size={21} /></div>
        </motion.div>
      </div>

      <div className="market-strip">
        <div className="market-head">
          <div>
            <span className="eyebrow"><span className="eyebrow-spark">✳</span> FROM THE MARKETPLACE</span>
            <h3>Themes made by people like you</h3>
          </div>
          <small>Tap a card to flip it ↻</small>
        </div>
        <div className="market-cards">
          {marketplace.map((t) => (
            <TiltedCard
              key={t.name}
              containerHeight="300px"
              containerWidth="100%"
              imageHeight="300px"
              imageWidth="100%"
              rotateAmplitude={14}
              scaleOnHover={1.04}
              radius={24}
              showTooltip={false}
              gyroscope={false}
              captionText={`${t.name} theme by ${t.by}`}
              backContent={
                <div className="market-back">
                  <span className="market-back-emoji">{t.emoji}</span>
                  <strong>{t.name}</strong>
                  <small>by {t.by}</small>
                  <span className="market-back-stat"><Download size={14} /> {t.installs} installs</span>
                  <span className="market-back-btn" style={{ background: t.accent }}>Install theme</span>
                </div>
              }
            >
              <div className={`market-front ${t.dark ? "is-dark" : ""}`} style={{ background: t.bg }}>
                <TiltedCardLayer depth={30} className="market-front-layer">
                  <span className="market-kicker">MY DAYORA</span>
                  <div className="market-mini" style={{ color: t.accent }}>
                    <span>{t.emoji}</span>
                    <b>06</b>
                    <small>days to go</small>
                    <i style={{ background: t.accent }} />
                  </div>
                  <strong>{t.name}</strong>
                  <small>by {t.by}</small>
                </TiltedCardLayer>
              </div>
            </TiltedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
