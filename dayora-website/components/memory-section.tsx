"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { BookHeart, Camera, MapPin, ArrowUpRight, Hand } from "lucide-react";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import CountUp from "@/components/reactbits/CountUp";

const memories = [
  { emoji: "🍓", title: "The slow Sunday", detail: "Little rituals · May 18", style: "memory-pink", r: -3 },
  { emoji: "🌊", title: "A day by the sea", detail: "Places we loved · June 02", style: "memory-blue", r: 2.2 },
  { emoji: "🎂", title: "Another candle", detail: "Celebrations · July 11", style: "memory-yellow", r: -1.2 }
];

export function MemorySection() {
  const board = useRef<HTMLDivElement>(null);

  return (
    <section className="memory-section section" id="memories">
      <div className="memory-top">
        <div>
          <div className="eyebrow"><span className="eyebrow-spark">✳</span> THE MEMORY KEEPER</div>
          <h2>Little moments.<br /><span className="serif-italic">Big keep-forever energy.</span></h2>
        </div>
        <p>Photos, notes, places and stories — gather the bits you never want to forget into a scrapbook that grows with you.</p>
      </div>
      <motion.div
        ref={board}
        className="memory-board"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="memory-board-label"><BookHeart size={17} /> THE LITTLE THINGS, VOL. 01 <em><Hand size={12} /> drag the photos around</em> <span>✳</span></div>
        <div className="memory-cards">
          {memories.map((memory, index) => (
            <motion.article
              className={`memory-card ${memory.style}`}
              key={memory.title}
              drag
              dragConstraints={board}
              dragElastic={0.18}
              dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
              initial={{ rotate: memory.r }}
              whileHover={{ scale: 1.04, rotate: memory.r * -0.5 }}
              whileDrag={{ scale: 1.1, rotate: memory.r * 2, zIndex: 10, boxShadow: "0 24px 40px #684b4330" }}
              style={{ zIndex: 3 - index }}
            >
              <div className="memory-image"><span>{memory.emoji}</span><i>✦</i></div>
              <div className="memory-caption"><strong>{memory.title}</strong><small>{memory.detail}</small></div>
            </motion.article>
          ))}
        </div>
        <div className="memory-note">
          <span>“</span>
          <ScrollReveal baseOpacity={0.15} enableBlur blurStrength={4} baseRotation={0} containerClassName="memory-reveal" textClassName="memory-reveal-text">
            The ordinary days are the ones I want to remember most.
          </ScrollReveal>
        </div>
        <div className="memory-board-footer">
          <span><Camera size={15} /> <CountUp to={128} duration={1.6} /> little moments saved</span>
          <span><MapPin size={15} /> <CountUp to={12} duration={1.2} /> places pinned</span>
        </div>
      </motion.div>
      <div className="memory-bottom-link"><span>YOUR STORY, STILL UNFOLDING.</span><a href="#get-started">Make a memory <ArrowUpRight size={16} /></a></div>
    </section>
  );
}
