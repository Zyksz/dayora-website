"use client";

import { useState } from "react";
import { ArrowUpRight, Heart, Sparkles } from "lucide-react";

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
        <div className="cta-pill"><Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE</div>
        <h2>Keep the good<br /><span className="serif-italic">days close.</span></h2>
        <p>Make a little room for the moments that make your life yours.</p>
        <form className="signup-form" onSubmit={handleSubmit} noValidate>
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" type="email" placeholder="Your email address" value={email} onChange={(event) => { setEmail(event.target.value); setMessage(""); }} />
          <button type="submit">Get early access <ArrowUpRight size={16} /></button>
        </form>
        <p className="form-message" aria-live="polite">{message}</p>
        <div className="cta-foot"><Heart size={14} fill="currentColor" /> Made for the moments that matter.</div>
      </div>
    </section>
  );
}
