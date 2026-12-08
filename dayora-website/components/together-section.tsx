"use client";

import { motion } from "motion/react";
import { Heart, Users, CalendarCheck, Gift, ArrowUpRight } from "lucide-react";

export function TogetherSection() {
  return (
    <section className="together-section section" id="together">
      <div className="together-intro">
        <div className="eyebrow"><span className="eyebrow-spark">✳</span> BETTER, TOGETHER</div>
        <h2>Some moments are<br /><span className="serif-italic">made to be shared.</span></h2>
        <p>Make a little space for your favourite people. Plan together, remember together, and keep the important stuff close.</p>
        <a href="#get-started" className="text-link">Meet your shared space <span>↗</span></a>
      </div>
      <motion.div
        className="shared-card"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="shared-card-head">
          <div><span className="shared-kicker">YOUR LITTLE UNIVERSE</span><h3>Our space <span>♡</span></h3></div>
          <div className="shared-avatars"><span>J</span><span>M</span><b>+</b></div>
        </div>
        <div className="shared-anniversary">
          <div className="shared-photo">🌅</div>
          <div><span>OUR NEXT MILESTONE</span><strong>Three years of us</strong><small>January 14 · in 24 days</small></div>
          <Heart size={19} fill="#E9879B" color="#E9879B" />
        </div>
        <div className="shared-list-title"><strong>Coming up together</strong><span>January 2026</span></div>
        <div className="shared-event"><span className="shared-event-icon pink"><CalendarCheck size={17} /></span><span><b>Anniversary dinner</b><small>Jan 14 · 7:00 PM</small></span><span className="event-status">Planned</span></div>
        <div className="shared-event"><span className="shared-event-icon yellow"><Gift size={17} /></span><span><b>Pick up a little surprise</b><small>Jan 12 · Jamie</small></span><span className="event-status done">Done ✓</span></div>
        <div className="shared-footer"><span><Users size={15} /> Just the two of you</span><span>View space <ArrowUpRight size={14} /></span></div>
      </motion.div>
    </section>
  );
}
