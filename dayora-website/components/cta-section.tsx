"use client";

import { useState } from "react";
import { ArrowUpRight, Heart, Sparkles } from "lucide-react";
import ShinyText from "@/components/reactbits/ShinyText";
import ClickSpark from "@/components/reactbits/ClickSpark";
import Magnet from "@/components/reactbits/Magnet";

export function CTASection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Pop in a valid email address and we'll save your spot.");
      return;
    }
    setMessage("Thanks! This demo form is ready to connect to your mailing list.");
  }

  return (
    <section className="cta-section section" id="get-started">
      <div className="cta-decoration cta-decoration-one">✳</div>
      <div className="cta-decoration cta-decoration-two">♡</div>
      <div className="cta-content">
        <div className="cta-pill"><Sparkles size={14} /> <ShinyText text="YOUR NEXT CHAPTER STARTS HERE" color="#e9c2d0" shineColor="#ffffff" speed={3} /></div>
        <h2>Keep the good<br /><span className="serif-italic">days close.</span></h2>
        <p>Make a little room for the moments that make your life yours.</p>
        <form className="signup-form" onSubmit={handleSubmit} noValidate>
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" type="email" placeholder="Your email address" value={email} onChange={(event) => { setEmail(event.target.value); setMessage(""); }} />
          <Magnet padding={40} magnetStrength={4} wrapperClassName="magnet-wrap">
            <ClickSpark sparkColor={["#f4a4b7", "#b39be8", "#ffd58a"]} sparkCount={12} sparkRadius={40} shape="star">
              <button type="submit">Get early access <ArrowUpRight size={16} /></button>
            </ClickSpark>
          </Magnet>
        </form>
        <p className="form-message" aria-live="polite">{message}</p>
        <div className="cta-foot"><Heart size={14} fill="currentColor" /> Made for the moments that matter.</div>
      </div>
    </section>
  );
}
