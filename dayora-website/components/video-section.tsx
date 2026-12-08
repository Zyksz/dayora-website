"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { tourChapters, TOUR_TOTAL_FRAMES, TOUR_FPS } from "@/lib/tour";

const chapters = tourChapters.filter((c) => !["intro", "pills", "headline", "outro"].includes(c.id));
const seconds = Math.round(TOUR_TOTAL_FRAMES / TOUR_FPS);

export function VideoSection() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);

  // The frame grows from a floating card to (almost) full width as it scrolls in.
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0.78, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [44, 22]);
  const rotateX = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [14, 0]);

  // Only play while on screen (and never autoplay with reduced motion).
  useEffect(() => {
    const el = video.current;
    if (!el || reduceMotion) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduceMotion]);

  function toggle() {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  function seek(start: number) {
    const el = video.current;
    if (!el) return;
    el.currentTime = start + 0.05;
    el.play().catch(() => {});
  }

  const active = [...chapters].reverse().find((c) => time >= c.start)?.id;

  return (
    <section className="video-section" id="tour" ref={section}>
      <div className="video-glow video-glow-one" />
      <div className="video-glow video-glow-two" />
      <div className="video-heading">
        <div className="eyebrow"><span className="eyebrow-spark">✳</span> THE QUICK TOUR</div>
        <h2>See Dayora in <span className="serif-italic">{seconds} seconds.</span></h2>
        <p>Countdowns, themes, shared spaces, memories, pop-up cards and a little AI magic. Here&apos;s the whole happy place in one go.</p>
      </div>

      <div className="video-perspective">
        <motion.div className="video-frame" style={{ scale, borderRadius: radius, rotateX }}>
          <video
            ref={video}
            className="tour-video"
            muted={muted}
            loop
            playsInline
            preload="metadata"
            poster="/video/dayora-tour-poster.jpg"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            aria-label="Dayora product tour video"
          >
            <source src="/video/dayora-tour.webm" type="video/webm" />
            <source src="/video/dayora-tour.mp4" type="video/mp4" />
          </video>
          <div className="video-controls">
            <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
              {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
            </button>
            <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute video" : "Mute video"}>
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>
        </motion.div>
      </div>

      <div className="video-chapters" role="group" aria-label="Jump to a feature in the video">
        {chapters.map((c) => (
          <button key={c.id} type="button" className={active === c.id ? "active" : ""} onClick={() => seek(c.start)}>
            <span>{new Date(c.start * 1000).toISOString().slice(15, 19)}</span>
            {c.label}
          </button>
        ))}
      </div>
    </section>
  );
}
