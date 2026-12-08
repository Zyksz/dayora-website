"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CalendarDays, Heart, Gift, BookHeart, Sparkles, RefreshCw, Download, Upload, Smartphone, Laptop, Tablet } from "lucide-react";
import Dock from "@/components/reactbits/Dock";
import CountUp from "@/components/reactbits/CountUp";

type Tab = "Home" | "People" | "Plans" | "Memories" | "You";

export function WidgetsSection() {
  const [tab, setTab] = useState<Tab>("Home");
  const icon = (I: typeof CalendarDays) => <I size={22} strokeWidth={1.9} />;

  return (
    <section className="widgets-section section" id="widgets">
      <div className="widgets-layout">
        <motion.div
          className="widgets-phone"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="widgets-screen">
            <div className="widgets-status"><span>9:41</span><span>● ● ▰</span></div>
            <div className="widgets-grid">
              <div className="w-tile w-countdown">
                <small>CHRISTMAS 🎄</small>
                <b><CountUp to={18} duration={1.2} /></b>
                <span>days to go</span>
              </div>
              <div className="w-tile w-us">
                <small>US ♡</small>
                <b><CountUp to={1072} duration={1.6} separator="," /></b>
                <span>days together</span>
              </div>
              <div className="w-tile w-wide">
                <small>THIS WEEK</small>
                <div className="w-week">
                  {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                    <span key={i} className={i === 5 ? "hot" : i === 2 ? "dot" : ""}>{d}<i /></span>
                  ))}
                </div>
                <span>Sat · Mum&apos;s birthday 💐</span>
              </div>
              <div className="w-tile w-memory"><span>🌊</span><small>1 year ago today</small></div>
              <div className="w-tile w-plan"><small>CHECKLIST</small><span>✓ Cake</span><span>✓ Invites</span><span className="todo">○ Balloons</span></div>
            </div>
            <div className="widgets-tab-label">{tab}</div>
            <Dock
              theme="light"
              position="bottom"
              baseItemSize={44}
              magnification={64}
              distance={140}
              panelHeight={60}
              showLabels
              items={[
                { icon: icon(CalendarDays), label: "Home", onClick: () => setTab("Home"), active: tab === "Home" },
                { icon: icon(Heart), label: "People", onClick: () => setTab("People"), active: tab === "People" },
                { icon: icon(Gift), label: "Plans", onClick: () => setTab("Plans"), active: tab === "Plans", badge: 2 },
                { icon: icon(BookHeart), label: "Memories", onClick: () => setTab("Memories"), active: tab === "Memories" },
                { icon: icon(Sparkles), label: "You", onClick: () => setTab("You"), active: tab === "You" }
              ]}
            />
          </div>
        </motion.div>

        <div className="widgets-copy">
          <div className="eyebrow"><span className="eyebrow-spark">✳</span> WIDGETS, DOCK &amp; SYNC</div>
          <h2>Right there on your<br /><span className="serif-italic">home screen.</span></h2>
          <p>Countdown, “days together” and this-week widgets keep the good stuff one glance away. The floating dock gets you anywhere in a tap — try hovering it.</p>
          <div className="sync-cards">
            <div><RefreshCw size={18} /><b>Sync everywhere</b><small>Phone, tablet and web, always up to date.</small></div>
            <div><Download size={18} /><b>Import calendars</b><small>Bring in Google, Apple or Outlook dates.</small></div>
            <div><Upload size={18} /><b>Your data, your way</b><small>Export everything, any time.</small></div>
          </div>
          <div className="device-row"><Smartphone size={18} /><Tablet size={18} /><Laptop size={18} /><span>iOS · Android · Web</span></div>
        </div>
      </div>
    </section>
  );
}
