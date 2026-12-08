"use client";

import ScrollStack, { ScrollStackItem } from "@/components/reactbits/ScrollStack";
import { CalendarPlus, Palette, UsersRound, BookHeart } from "lucide-react";

const steps = [
  {
    icon: CalendarPlus, n: "01", title: "Add your days", tint: "#fff0e9", accent: "#e88a6f",
    text: "Birthdays, anniversaries, trips and the tiny traditions. Import your calendar or add them in a tap.",
    chips: ["🎂 Birthday", "💍 Anniversary", "✈️ Trip", "☕ Sunday ritual"]
  },
  {
    icon: Palette, n: "02", title: "Make it yours", tint: "#f0edff", accent: "#8f7be0",
    text: "Pick a theme, tweak the colours and fonts, or install one the community made.",
    chips: ["Peachy keen", "Lilac daydream", "Mint condition", "Berry sweet"]
  },
  {
    icon: UsersRound, n: "03", title: "Share it", tint: "#eaf6ef", accent: "#5fae8a",
    text: "Invite your partner, family or friends into a shared space with its own calendar and plans.",
    chips: ["💞 Couple", "🏡 Family", "🎉 Friends"]
  },
  {
    icon: BookHeart, n: "04", title: "Keep the memories", tint: "#fcecf1", accent: "#d97891",
    text: "When the day comes and goes, save the photos, notes and places so the story stays.",
    chips: ["📸 Photos", "📝 Diary", "📍 Places", "✨ AI summary"]
  }
];

export function HowItWorks() {
  return (
    <section className="how-section" id="how">
      <div className="section-heading">
        <div className="eyebrow"><span className="eyebrow-spark">✳</span> HOW IT WORKS</div>
        <h2>Four little steps to<br /><span className="serif-italic">a happier calendar.</span></h2>
      </div>
      <ScrollStack useWindowScroll smoothScroll={false} itemDistance={120} itemStackDistance={28} stackPosition="18%" baseScale={0.88} itemScale={0.03} dimAmount={0.06} className="how-stack">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <ScrollStackItem key={s.n} itemClassName="how-card" style={{ background: s.tint }}>
              <div className="how-card-copy">
                <span className="how-num" style={{ color: s.accent }}>{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="how-chips">{s.chips.map((c) => <span key={c}>{c}</span>)}</div>
              </div>
              <div className="how-card-art" style={{ color: s.accent }}>
                <Icon size={84} strokeWidth={1.2} />
              </div>
            </ScrollStackItem>
          );
        })}
      </ScrollStack>
    </section>
  );
}
