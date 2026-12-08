"use client";

import { motion } from "motion/react";
import { BookHeart, Camera, MapPin, ArrowUpRight } from "lucide-react";

const memories = [
  { emoji: "🍓", title: "The slow Sunday", detail: "Little rituals · May 18", style: "memory-pink" },
  { emoji: "🌊", title: "A day by the sea", detail: "Places we loved · June 02", style: "memory-blue" },
  { emoji: "🎂", title: "Another candle", detail: "Celebrations · July 11", style: "memory-yellow" }
];

export function MemorySection() {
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
        className="memory-board"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="memory-board-label"><BookHeart size={17} /> THE LITTLE THINGS, VOL. 01 <span>✳</span></div>
        <div className="memory-cards">
          {memories.map((memory, index) => (
            <article className={`memory-card ${memory.style}`} key={memory.title} style={{ transform: `rotate(${[-3, 2.2, -1.2][index]}deg)` }}>
              <div className="memory-image"><span>{memory.emoji}</span><i>✦</i></div>
              <div className="memory-caption"><strong>{memory.title}</strong><small>{memory.detail}</small></div>
            </article>
          ))}
        </div>
        <div className="memory-note"><span>“</span> The ordinary days are the ones I want to remember most.</div>
        <div className="memory-board-footer"><span><Camera size={15} /> 128 little moments saved</span><span><MapPin size={15} /> 12 places pinned</span></div>
      </motion.div>
      <div className="memory-bottom-link"><span>YOUR STORY, STILL UNFOLDING.</span><a href="#get-started">Make a memory <ArrowUpRight size={16} /></a></div>
    </section>
  );
}
