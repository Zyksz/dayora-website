import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Pricing } from "@/components/pricing";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Dayora is free to start, with Plus, Couple, Family, Premium and Creator plans coming soon."
};

const faqs = [
  { q: "Is Dayora free?", a: "Yes. Events, the calendar, basic countdowns, basic themes and a few card templates are free forever." },
  { q: "When will paid plans be available?", a: "Prices are still being finalised. Join the early-access list and we'll let you know first." },
  { q: "Can I share one plan with my partner or family?", a: "That's exactly what the Couple and Family plans are for — everyone in the space gets the shared features." },
  { q: "Can I take my data with me?", a: "Always. You can export your events, memories and themes at any time." }
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="eyebrow"><span className="eyebrow-spark">✳</span> PLANS &amp; PRICING</div>
          <h1>Free to start.<br /><span className="serif-italic">Room to grow.</span></h1>
          <p>Every plan keeps your moments safe. Upgrade when you want a little more magic.</p>
        </section>
        <Pricing heading={false} />
        <section className="faq-section">
          <h2>Little questions</h2>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
