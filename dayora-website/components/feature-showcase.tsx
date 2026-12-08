"use client";

import { motion } from "motion/react";
import {
  CalendarHeart, Timer, UsersRound, Gift, MapPinned, BookHeart,
  ArrowUpRight
} from "lucide-react";

const features = [
  {
    number: "01", title: "Never miss a reason to celebrate.",
    description: "Birthdays, festivals, firsts and your own wonderfully random traditions. Give every date its own little spotlight.",
    icon: CalendarHeart, color: "peach", tag: "Special days"
  },
  {
    number: "02", title: "A countdown for the butterflies.",
    description: "Count down to the big day, or count up from the moment everything changed. Your time, your way.",
    icon: Timer, color: "lavender", tag: "Countdowns"
  },
  {
    number: "03", title: "Make plans feel like play.",
    description: "Keep gifts, checklists, budgets and shared plans together so the fun starts before the day arrives.",
    icon: Gift, color: "yellow", tag: "Event planning"
  },
  {
    number: "04", title: "Keep your favourite people close.",
    description: "Shared calendars, couple spaces and family moments make it easier to show up for each other.",
    icon: UsersRound, color: "mint", tag: "Together"
  },
  {
    number: "05", title: "Pin the places that stay with you.",
    description: "Save meaningful spots and turn a list of places into a lovely day out, one stop at a time.",
    icon: MapPinned, color: "blue", tag: "Places & journeys"
  },
  {
    number: "06", title: "A scrapbook for real life.",
    description: "Bring photos, notes and little stories together in a diary that feels like yours.",
    icon: BookHeart, color: "rose", tag: "Memories"
  }
];

export function FeatureShowcase() {
  return (
    <section className="section features-section" id="features">
      <div className="section-heading">
        <div className="eyebrow"><span className="eyebrow-spark">✳</span> THE GOOD STUFF</div>
        <h2>All the little things.<br /><span className="serif-italic">In one happy place.</span></h2>
        <p>Life doesn&apos;t happen in neat little boxes. Dayora gives all your moments a home that feels just right.</p>
      </div>
      <div className="feature-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.article
              className={`feature-card ${feature.color}`}
              key={feature.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
            >
              <div className="feature-card-top">
                <span className="feature-number">{feature.number}</span>
                <span className="feature-icon"><Icon size={21} strokeWidth={1.8} /></span>
              </div>
              <span className="feature-tag">{feature.tag}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <a href="#get-started" aria-label={`Learn more about ${feature.tag}`} className="round-arrow"><ArrowUpRight size={17} /></a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
