"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Users, CalendarCheck, Gift, ArrowUpRight, Home, PartyPopper } from "lucide-react";
import CountUp from "@/components/reactbits/CountUp";

const modes = {
  couple: {
    label: "Couple", icon: Heart, title: "Our space", avatars: ["J", "M"], foot: "Just the two of you",
    milestone: { emoji: "🌅", kicker: "TOGETHER FOR", count: 1072, unit: "days", note: "Three years on January 14" },
    events: [
      { icon: CalendarCheck, tone: "pink", title: "Anniversary dinner", meta: "Jan 14 · 7:00 PM", status: "Planned" },
      { icon: Gift, tone: "yellow", title: "Pick up a little surprise", meta: "Jan 12 · Jamie", status: "Done ✓", done: true }
    ],
    timeline: ["First date", "Moved in", "Paris trip", "3 years"]
  },
  family: {
    label: "Family", icon: Home, title: "The Tan family", avatars: ["M", "D", "A", "L"], foot: "5 members · shared calendar",
    milestone: { emoji: "🎂", kicker: "GRANDMA TURNS", count: 80, unit: "years", note: "Party on Saturday, Feb 8" },
    events: [
      { icon: PartyPopper, tone: "pink", title: "Grandma's 80th", meta: "Feb 8 · Dad is hosting", status: "Planning" },
      { icon: CalendarCheck, tone: "yellow", title: "School concert", meta: "Feb 2 · 4:30 PM", status: "Done ✓", done: true }
    ],
    timeline: ["Lily born", "New house", "Bali", "Grandma 80"]
  },
  friends: {
    label: "Friends", icon: PartyPopper, title: "Uni crew", avatars: ["K", "R", "S"], foot: "8 friends · 3 plans in progress",
    milestone: { emoji: "🏕️", kicker: "COUNTDOWN TO CAMP", count: 42, unit: "days", note: "Packing list: 18 of 24 done" },
    events: [
      { icon: Gift, tone: "pink", title: "Secret Santa draw", meta: "Dec 15 · budget RM50", status: "Planned" },
      { icon: CalendarCheck, tone: "yellow", title: "Book the cabins", meta: "Dec 10 · Sam", status: "Done ✓", done: true }
    ],
    timeline: ["Met at uni", "Road trip", "Sam's wedding", "Camp 2027"]
  }
} as const;

type Mode = keyof typeof modes;

export function TogetherSection() {
  const [mode, setMode] = useState<Mode>("couple");
  const m = modes[mode];

  return (
    <section className="together-section section" id="together">
      <div className="together-intro">
        <div className="eyebrow"><span className="eyebrow-spark">✳</span> BETTER, TOGETHER</div>
        <h2>Some moments are<br /><span className="serif-italic">made to be shared.</span></h2>
        <p>Make a little space for your favourite people. Plan together, remember together, and keep the important stuff close.</p>
        <div className="mode-tabs" role="tablist" aria-label="Shared space modes">
          {(Object.keys(modes) as Mode[]).map((key) => {
            const Icon = modes[key].icon;
            return (
              <button key={key} role="tab" aria-selected={mode === key} className={mode === key ? "active" : ""} onClick={() => setMode(key)}>
                {mode === key && <motion.span layoutId="mode-pill" className="mode-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="mode-label"><Icon size={14} /> {modes[key].label}</span>
              </button>
            );
          })}
        </div>
        <a href="#get-started" className="text-link">Meet your shared space <span>↗</span></a>
      </div>

      <motion.div
        className="shared-card"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <AnimatePresence mode="wait">
          <motion.div key={mode} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
            <div className="shared-card-head">
              <div><span className="shared-kicker">YOUR LITTLE UNIVERSE</span><h3>{m.title} <span>♡</span></h3></div>
              <div className="shared-avatars">{m.avatars.map((a) => <span key={a}>{a}</span>)}<b>+</b></div>
            </div>
            <div className="shared-anniversary">
              <div className="shared-photo">{m.milestone.emoji}</div>
              <div>
                <span>{m.milestone.kicker}</span>
                <strong className="shared-count"><CountUp to={m.milestone.count} duration={1.4} separator="," mode="roll" /> {m.milestone.unit}</strong>
                <small>{m.milestone.note}</small>
              </div>
              <Heart size={19} fill="#E9879B" color="#E9879B" />
            </div>
            <div className="shared-timeline" aria-label="Relationship timeline">
              {m.timeline.map((t, i) => (
                <div key={t} className="shared-timeline-dot" style={{ ["--i" as string]: i }}><i /><small>{t}</small></div>
              ))}
            </div>
            <div className="shared-list-title"><strong>Coming up together</strong><span>This month</span></div>
            {m.events.map((e) => {
              const Icon = e.icon;
              return (
                <div className="shared-event" key={e.title}>
                  <span className={`shared-event-icon ${e.tone}`}><Icon size={17} /></span>
                  <span><b>{e.title}</b><small>{e.meta}</small></span>
                  <span className={`event-status ${"done" in e && e.done ? "done" : ""}`}>{e.status}</span>
                </div>
              );
            })}
            <div className="shared-footer"><span><Users size={15} /> {m.foot}</span><span>View space <ArrowUpRight size={14} /></span></div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
