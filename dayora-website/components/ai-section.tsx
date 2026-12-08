"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Send, WandSparkles, MapPin, Gift, ListChecks, BookHeart } from "lucide-react";
import TextType from "@/components/reactbits/TextType";

const replies: Record<string, string> = {
  "Plan a cosy anniversary day":
    "Lovely! ☕ Slow breakfast at the café where you met → 🌳 a walk in the botanic garden → 🍝 dinner at 7. I've added it to your shared calendar with a little checklist.",
  "Help me find a thoughtful gift":
    "Jamie loves film photography and matcha 🍵. How about a vintage camera strap + a matcha tasting set? Both fit your RM150 budget — want me to add them to the gift tracker?",
  "Make a checklist for a birthday":
    "Here's a start 🎈 Book the venue · Send invites (Card Studio!) · Order the cake · Balloons & candles · Make a playlist. I've set reminders a week and a day before."
};

const prompts = Object.keys(replies);

const summary =
  "This year you saved 128 moments 📸 — 9 trips, 14 celebrations and 31 slow Sundays. Your most-loved place was the seaside café, and you spent the most time with Jamie ♡";

export function AISection() {
  const [tab, setTab] = useState<"plan" | "summary">("plan");
  const [prompt, setPrompt] = useState(prompts[0]);
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <section className="ai-section section" id="ai">
      <div className="ai-copy">
        <div className="eyebrow"><span className="eyebrow-spark">✳</span> A HELPFUL LITTLE SIDEKICK</div>
        <h2>Big ideas, minus<br /><span className="serif-italic">the blank-page panic.</span></h2>
        <p>From thoughtful gift ideas to a day-out itinerary, your Dayora assistant helps turn “we should do something” into a lovely plan — and wraps up your year in memories.</p>
        <div className="ai-points">
          <span><WandSparkles size={17} /> Event ideas that feel personal</span>
          <span><Gift size={17} /> Gift inspiration for your people</span>
          <span><MapPin size={17} /> Little adventures, mapped out</span>
          <span><BookHeart size={17} /> Gentle summaries of your memories</span>
        </div>
      </div>
      <motion.div
        className="ai-demo"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
      >
        <div className="ai-demo-header">
          <div className="ai-sparkle"><Sparkles size={18} /></div>
          <div><strong>Your Dayora sidekick</strong><small>Here for the happy planning</small></div>
          <span className="online-dot" />
        </div>
        <div className="ai-tabs" role="tablist">
          <button role="tab" aria-selected={tab === "plan"} className={tab === "plan" ? "active" : ""} onClick={() => setTab("plan")}>Plan something</button>
          <button role="tab" aria-selected={tab === "summary"} className={tab === "summary" ? "active" : ""} onClick={() => setTab("summary")}>My year in memories</button>
        </div>
        {tab === "plan" ? (
          <div className="ai-chat">
            <div className="chat-bubble assistant">Hey! ✨ What are we dreaming up today?</div>
            <div className="prompt-chips">
              {prompts.map((item) => (
                <button key={item} onClick={() => { setPrompt(item); setSubmitted(item); }} className={prompt === item ? "chosen" : ""}>
                  {item}
                </button>
              ))}
            </div>
            {submitted && (
              <>
                <div className="chat-bubble user">{submitted}</div>
                <div className="chat-bubble assistant response">
                  <TextType key={submitted} text={replies[submitted] ?? "Ooh, I love that idea! Let me sketch a little plan for you… 🌷"} typingSpeed={18} loop={false} showCursor cursorCharacter="▍" cursorColor="#a48bd1" />
                </div>
              </>
            )}
            <form className="chat-input" onSubmit={(event) => { event.preventDefault(); if (prompt.trim()) setSubmitted(prompt.trim()); }}>
              <input aria-label="Ask Dayora assistant" value={prompt} onChange={(event) => setPrompt(event.target.value)} />
              <button type="submit" aria-label="Send prompt"><Send size={17} /></button>
            </form>
            <div className="ai-demo-foot"><ListChecks size={14} /> A little help, always on your terms.</div>
          </div>
        ) : (
          <div className="ai-chat">
            <div className="ai-summary-card">
              <span className="ai-summary-kicker">2026 · WRAPPED</span>
              <TextType text={summary} typingSpeed={16} loop={false} showCursor={false} startOnVisible />
              <div className="ai-summary-stats"><span><b>128</b> moments</span><span><b>9</b> trips</span><span><b>14</b> celebrations</span></div>
            </div>
            <div className="ai-demo-foot"><BookHeart size={14} /> Summaries stay private to you.</div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
