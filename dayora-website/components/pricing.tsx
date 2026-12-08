"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { tiers } from "@/lib/features";

export function Pricing({ heading = true }: { heading?: boolean }) {
  return (
    <section className="pricing-section section" id="pricing">
      {heading && (
        <div className="section-heading">
          <div className="eyebrow"><span className="eyebrow-spark">✳</span> PLANS</div>
          <h2>Free to start.<br /><span className="serif-italic">Room to grow.</span></h2>
          <p>Every plan keeps your moments safe. Upgrade when you want more magic — prices are coming soon.</p>
        </div>
      )}
      <div className="pricing-grid">
        {tiers.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
          >
            <SpotlightCard
              theme={t.featured ? "dark" : "light"}
              spotlightColor={t.featured ? "rgba(244,164,183,0.45)" : "rgba(217,120,145,0.25)"}
              className={`price-card ${t.featured ? "featured" : ""}`}
              style={t.featured ? { ["--spotlight-card-surface" as string]: "#29252d" } : undefined}
            >
              {t.featured && <span className="price-badge">Most loved</span>}
              <h3>{t.name}</h3>
              <p>{t.blurb}</p>
              <div className="price-amount">{t.name === "Free" ? "RM0" : "Soon"}<small>{t.name === "Free" ? " forever" : " · join the waitlist"}</small></div>
              <ul>
                {t.items.map((item) => <li key={item}><Check size={14} /> {item}</li>)}
              </ul>
              <Link href="/#get-started" className="price-cta">{t.name === "Free" ? "Get early access" : "Notify me"}</Link>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
