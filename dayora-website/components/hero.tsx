"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight, CalendarDays, Heart, Sparkles, Star, Gift,
  MapPin, Check, ChevronRight
} from "lucide-react";

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="top">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={rise}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="eyebrow"><span className="eyebrow-spark">✳</span> A LITTLE MORE MAGIC IN EVERY DAY</div>
          <h1>Make room for<br /><span className="headline-highlight">what matters.</span></h1>
          <p className="hero-description">
            The happy dates, the tiny traditions, the people you love.
            Keep every special moment close with one joyful place for it all.
          </p>
          <div className="hero-actions">
            <a href="#get-started" className="button button-primary">
              Find your happy place <ArrowRight size={17} />
            </a>
            <a href="#features" className="text-link">Take a little tour <span>↘</span></a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span className="avatar avatar-a">J</span>
              <span className="avatar avatar-b">M</span>
              <span className="avatar avatar-c">A</span>
              <span className="avatar avatar-d">S</span>
            </div>
            <div><strong>A home for your moments</strong><span>Made for your kind of life.</span></div>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
        >
          <div className="hero-confetti confetti-one">✦</div>
          <div className="hero-confetti confetti-two">✳</div>
          <div className="hero-confetti confetti-three">♡</div>

          <div className="floating-note note-top">
            <span className="note-icon note-heart"><Heart size={15} fill="currentColor" /></span>
            <span><strong>Our little milestone</strong><small>Something lovely is coming</small></span>
          </div>

          <div className="phone-frame">
            <div className="phone-island" />
            <div className="phone-screen">
              <div className="phone-topline"><span>9:41</span><span>● ● ▰</span></div>
              <div className="phone-greeting">
                <span>MONDAY, DECEMBER 7</span>
                <strong>Hey, sunshine <span>☀️</span></strong>
                <small>A lovely day to remember.</small>
              </div>
              <div className="phone-countdown">
                <div className="countdown-top"><span>UP NEXT</span><span className="tiny-pill">Holiday magic</span></div>
                <div className="countdown-art">🎄</div>
                <strong>Christmas Day</strong>
                <div className="count-number">18 <small>days to go</small></div>
                <div className="count-progress"><i /></div>
              </div>
              <div className="phone-section-heading"><strong>Little things ahead</strong><span>See all</span></div>
              <div className="phone-event">
                <span className="event-emoji event-pink">💐</span>
                <span><b>Mum&apos;s birthday</b><small>Saturday · Dec 12</small></span>
                <ChevronRight size={15} />
              </div>
              <div className="phone-event">
                <span className="event-emoji event-yellow">☕</span>
                <span><b>Sunday coffee date</b><small>Sunday · Dec 13</small></span>
                <ChevronRight size={15} />
              </div>
              <div className="phone-tabbar">
                <span className="active"><CalendarDays size={16} />Home</span>
                <span><Heart size={16} />People</span>
                <span><Gift size={16} />Plans</span>
                <span><Sparkles size={16} />You</span>
              </div>
            </div>
          </div>

          <div className="floating-note note-bottom">
            <span className="note-icon note-map"><MapPin size={15} /></span>
            <span><strong>Little places, big memories</strong><small>Your moments have a map, too.</small></span>
            <span className="note-check"><Check size={13} /></span>
          </div>

          <div className="mini-sticker sticker-star"><Star size={18} fill="currentColor" /></div>
        </motion.div>
      </div>
      <div className="hero-bottom">
        <span>YOUR DAYS, WITH A LITTLE MORE DELIGHT</span>
        <div className="hero-bottom-line" />
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}
