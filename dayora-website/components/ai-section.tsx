"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Send, WandSparkles, MapPin, Gift, ListChecks } from "lucide-react";

const prompts = [
  "Plan a cosy anniversary day",
  "Help me find a thoughtful gift",
  "Make a checklist for a birthday"
];

export function AISection() {
  const [prompt, setPrompt] = useState(prompts[0]);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="ai-section section" id="ai">
      <div className="ai-copy">
        <div className="eyebrow"><span className="eyebrow-spark">✳</span> A HELPFUL LITTLE SIDEKICK</div>
        <h2>Big ideas, minus<br /><span className="serif-italic">the blank-page panic.</span></h2>
        <p>From thoughtful gift ideas to a day-out itinerary, your Dayora assistant helps turn “we should do something” into a lovely plan.</p>
        <div className="ai-points">
          <span><WandSparkles size={17} /> Event ideas that feel personal</span>
          <span><Gift size={17} /> Gift inspiration for your people</span>
          <span><MapPin size={17} /> Little adventures, mapped out</span>
        </div>
      </div>
      <motion.div
        className="ai-demo"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
      >
        <div className="ai-demo-header"><div className="ai-sparkle"><Sparkles size={18} /></div><div><strong>Your Dayora sidekick</strong><small>Here for the happy planning</small></div><span className="online-dot" /></div>
        <div className="ai-chat">
          <div className="chat-date">A LITTLE HELP, RIGHT ON TIME</div>
          <div className="chat-bubble assistant">Hey! ✨ What are we dreaming up today?</div>
          <div className="prompt-chips">
            {prompts.map((item) => (
              <button key={item} onClick={() => { setPrompt(item); setSubmitted(false); }} className={prompt === item ? "chosen" : ""}>
                {item}
              </button>
            ))}
          </div>
          {submitted && (
            <div className="chat-bubble assistant response">
              Lovely choice! I&apos;d start with a few personal touches, a simple timeline and a little room for spontaneity. Your plan is ready to make your own. 🌷
            </div>
          )}
          <form className="chat-input" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
            <input aria-label="Ask Dayora assistant" value={prompt} onChange={(event) => { setPrompt(event.target.value); setSubmitted(false); }} />
            <button type="submit" aria-label="Send prompt"><Send size={17} /></button>
          </form>
          <div className="ai-demo-foot"><ListChecks size={14} /> A little help, always on your terms.</div>
        </div>
      </motion.div>
    </section>
  );
}
