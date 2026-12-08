"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Heart, Star, MapPin, Check, Play } from "lucide-react";
import SplitText from "@/components/reactbits/SplitText";
import RotatingText from "@/components/reactbits/RotatingText";
import Magnet from "@/components/reactbits/Magnet";
import ClickSpark from "@/components/reactbits/ClickSpark";
import { CssPhone, HomeScreen } from "@/components/phone-screen";

const SoftAurora = dynamic(() => import("@/components/reactbits/SoftAurora"), { ssr: false });
const PhoneCanvas = dynamic(() => import("@/components/three/phone-canvas"), { ssr: false });

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

function useCanUse3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let webgl = false;
    try {
      webgl = !!document.createElement("canvas").getContext("webgl2");
    } catch {
      webgl = false;
    }
    setOk(!reduced && webgl);
  }, []);
  return ok;
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const can3D = useCanUse3D();
  const [ready, setReady] = useState(false);

  return (
    <section className="hero-section" id="top">
      <div className="hero-aurora" aria-hidden="true">
        {can3D && (
          <SoftAurora color1="#fde3ea" color2="#c9b8f5" lightMode brightness={1.05} speed={0.35} opacity={0.75} mouseInfluence={0.15} clickPulse={false} />
        )}
      </div>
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
          <h1 className="hero-title">
            <SplitText text="Make room for" tag="span" splitType="chars" effect="rise" delay={28} duration={0.7} trigger="load" hoverEffect="lift" textAlign="inherit" className="hero-title-line" />
            <span className="headline-highlight">what matters.</span>
          </h1>
          <div className="hero-rotator">
            <span>For</span>
            <RotatingText
              texts={["birthdays", "anniversaries", "first dates", "family trips", "little wins"]}
              effect="slide"
              rotationInterval={2200}
              staggerDuration={0.02}
              splitBy="characters"
              highlight
              highlightColor="#29252d"
              mainClassName="hero-rotator-pill"
            />
          </div>
          <p className="hero-description">
            The happy dates, the tiny traditions, the people you love.
            Keep every special moment close with one joyful place for it all.
          </p>
          <div className="hero-actions">
            <Magnet padding={60} magnetStrength={3} wrapperClassName="magnet-wrap">
              <ClickSpark sparkColor={["#f4a4b7", "#b39be8", "#f1c27d"]} sparkCount={10} sparkRadius={34} shape="star">
                <a href="#get-started" className="button button-primary">
                  Find your happy place <ArrowRight size={17} />
                </a>
              </ClickSpark>
            </Magnet>
            <a href="#tour" className="text-link watch-link"><span className="watch-dot"><Play size={12} fill="currentColor" /></span> Watch the 30-second tour</a>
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

          <div className={`hero-phone-stage ${ready ? "is-3d" : ""}`}>
            <div className="hero-phone-fallback" aria-hidden={ready}>
              <CssPhone />
            </div>
            {can3D && (
              <div className="hero-phone-3d" aria-hidden="true">
                <PhoneCanvas onReady={() => setReady(true)}>
                  <HomeScreen />
                </PhoneCanvas>
              </div>
            )}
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
