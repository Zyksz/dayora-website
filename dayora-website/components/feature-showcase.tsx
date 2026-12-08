"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { features, type Feature } from "@/lib/features";

const spot: Record<Feature["tint"], string> = {
  peach: "rgba(240, 141, 114, 0.28)",
  lavender: "rgba(153, 133, 232, 0.28)",
  yellow: "rgba(227, 169, 78, 0.28)",
  mint: "rgba(103, 185, 149, 0.28)",
  blue: "rgba(108, 160, 205, 0.28)",
  rose: "rgba(217, 120, 145, 0.3)"
};

const surface: Record<Feature["tint"], string> = {
  peach: "#fff0e9",
  lavender: "#f0edff",
  yellow: "#fff5dc",
  mint: "#eaf6ef",
  blue: "#eaf3fa",
  rose: "#fcecf1"
};

/** Small animated mockups for the larger bento tiles. */
function FeatureVisual({ slug }: { slug: string }) {
  switch (slug) {
    case "special-days":
      return (
        <div className="fv fv-days" aria-hidden="true">
          {[["🎂", "Mia turns 7", "in 3 days"], ["💍", "Our anniversary", "in 24 days"], ["🎄", "Christmas", "in 18 days"]].map(([e, t, d], i) => (
            <div className="fv-day" key={t} style={{ animationDelay: `${i * 0.4}s` }}><span>{e}</span><b>{t}</b><small>{d}</small></div>
          ))}
        </div>
      );
    case "theme-studio":
      return (
        <div className="fv fv-theme" aria-hidden="true">
          <div className="fv-theme-card"><i /><i /><i /></div>
          <div className="fv-swatches">{["#F08D72", "#9985E8", "#67B995", "#D9789A"].map((c) => <span key={c} style={{ background: c }} />)}</div>
        </div>
      );
    case "shared-spaces":
      return (
        <div className="fv fv-shared" aria-hidden="true">
          <div className="fv-avatars"><span>J</span><span>M</span><span>A</span><b>+2</b></div>
          <div className="fv-chips"><span>💞 Couple</span><span>🏡 Family</span><span>🎉 Friends</span></div>
        </div>
      );
    case "places":
      return (
        <svg className="fv fv-map" viewBox="0 0 260 110" aria-hidden="true">
          <path className="fv-route" d="M14 86 C 60 20, 90 100, 132 54 S 210 18, 246 40" />
          {[[14, 86], [132, 54], [246, 40]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" />)}
        </svg>
      );
    case "memories":
      return (
        <div className="fv fv-polaroids" aria-hidden="true">
          {["🌊", "🍓", "🎂"].map((e, i) => <div key={e} className="fv-polaroid" style={{ ["--r" as string]: `${[-8, 4, -2][i]}deg` }}><span>{e}</span></div>)}
        </div>
      );
    case "card-studio":
      return (
        <div className="fv fv-card" aria-hidden="true">
          <div className="fv-card-back" />
          <div className="fv-card-front"><span>Happy<br />birthday!</span></div>
          <div className="fv-card-pop">🎈</div>
        </div>
      );
    case "personalisation":
      return (
        <div className="fv fv-widgets" aria-hidden="true">
          <div className="fv-widget"><b>18</b><small>days to Christmas</small></div>
          <div className="fv-widget fv-widget-dark"><b>3y</b><small>of us ♡</small></div>
          <div className="fv-toggle"><i /></div>
        </div>
      );
    default:
      return null;
  }
}

export function FeatureShowcase() {
  return (
    <section className="section features-section" id="features">
      <div className="section-heading">
        <div className="eyebrow"><span className="eyebrow-spark">✳</span> THE GOOD STUFF · 13 WAYS TO KEEP IT CLOSE</div>
        <h2>All the little things.<br /><span className="serif-italic">In one happy place.</span></h2>
        <p>Life doesn&apos;t happen in neat little boxes. Dayora gives all your moments a home that feels just right.</p>
      </div>
      <div className="bento-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.slug}
              className={`bento-cell bento-${feature.size}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (index % 4) * 0.06 }}
            >
              <SpotlightCard theme="light" spotlightColor={spot[feature.tint]} spotlightSize={280} className={`bento-card tint-${feature.tint}`} style={{ ["--spotlight-card-surface" as string]: surface[feature.tint] }}>
                <div className="feature-card-top">
                  <span className="feature-number">{feature.number}</span>
                  <span className="feature-icon"><Icon size={21} strokeWidth={1.8} /></span>
                </div>
                <span className="feature-tag">{feature.tag}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <FeatureVisual slug={feature.slug} />
                <Link href={`/features#${feature.slug}`} aria-label={`More about ${feature.tag}`} className="round-arrow"><ArrowUpRight size={17} /></Link>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
      <div className="features-more">
        <Link href="/features" className="button button-dark">See every feature in detail <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  );
}
