import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CardStudio } from "@/components/card-studio";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Card Studio",
  description: "Design flat, folded, envelope and 3D pop-up cards in Dayora, then share a link that opens with a flourish."
};

const steps = [
  { n: "01", t: "Pick a template", d: "Start from a community template or a blank card." },
  { n: "02", t: "Make it yours", d: "Change the colours, words, photos and pop-up pieces." },
  { n: "03", t: "Send a link", d: "Your card opens with its animation — no app needed." }
];

export default function CardsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="eyebrow"><span className="eyebrow-spark">✳</span> CARD STUDIO</div>
          <h1>Send a little<br /><span className="serif-italic">pop of joy.</span></h1>
          <p>Flat, folded, envelope and 3D pop-up cards for birthdays, anniversaries and every “just because”.</p>
        </section>
        <CardStudio id="studio" />
        <section className="steps-row">
          {steps.map((s) => (
            <div key={s.n}><span>{s.n}</span><b>{s.t}</b><small>{s.d}</small></div>
          ))}
        </section>
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
