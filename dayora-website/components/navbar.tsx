"use client";

import { useState } from "react";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Features", href: "#features" },
  { label: "Themes", href: "#themes" },
  { label: "Together", href: "#together" },
  { label: "Memories", href: "#memories" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#top" aria-label="Dayora home">
          <span className="brand-mark"><Sparkles size={19} strokeWidth={2.4} /></span>
          <span>dayora<span className="brand-period">.</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <a className="nav-cta" href="#get-started">
          Get early access <ArrowUpRight size={16} />
        </a>

        <button
          className="mobile-menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#get-started" className="mobile-nav-cta" onClick={() => setOpen(false)}>
            Get early access <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
