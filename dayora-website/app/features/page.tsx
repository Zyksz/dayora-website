import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { features } from "@/lib/features";

export const metadata: Metadata = {
  title: "Features",
  description: "Every Dayora feature: special days, countdowns, Theme Studio, shared spaces, memories, Card Studio, AI and more."
};

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="eyebrow"><span className="eyebrow-spark">✳</span> EVERYTHING IN DAYORA</div>
          <h1>Thirteen ways to keep<br /><span className="serif-italic">the good days close.</span></h1>
          <p>From the first countdown to the last photo in the album, here&apos;s every part of your happy place.</p>
          <nav className="page-jump" aria-label="Jump to a feature">
            {features.map((f) => <a key={f.slug} href={`#${f.slug}`}>{f.tag}</a>)}
          </nav>
        </section>
        <div className="feature-detail-list">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <article key={f.slug} id={f.slug} className={`feature-detail tint-${f.tint} ${i % 2 ? "flip" : ""}`}>
                <div className="feature-detail-copy">
                  <span className="feature-tag">{f.number} · {f.tag}</span>
                  <h2>{f.title}</h2>
                  <p>{f.description}</p>
                  <ul>{f.points.map((p) => <li key={p}><Check size={15} /> {p}</li>)}</ul>
                </div>
                <div className="feature-detail-art" aria-hidden="true">
                  <Icon size={96} strokeWidth={1.1} />
                </div>
              </article>
            );
          })}
        </div>
        <div className="features-more">
          <Link href="/#tour" className="button button-dark">Watch the quick tour <ArrowUpRight size={16} /></Link>
        </div>
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
