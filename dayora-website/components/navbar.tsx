"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Tour", href: "/#tour" },
  { label: "Features", href: "/features" },
  { label: "Themes", href: "/#themes" },
  { label: "Cards", href: "/cards" },
  { label: "Pricing", href: "/pricing" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-shell">
        <Link className="brand" href="/" aria-label="Dayora home">
          <motion.span className="brand-mark" whileHover={{ rotate: 18, scale: 1.08 }} transition={{ type: "spring", stiffness: 400, damping: 14 }}>
            <Sparkles size={19} strokeWidth={2.4} />
          </motion.span>
          <span>dayora<span className="brand-period">.</span></span>
        </Link>

        <nav className="desktop-nav pill-nav" aria-label="Main navigation" onMouseLeave={() => setHovered(null)}>
          {links.map((link) => {
            const current = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} onMouseEnter={() => setHovered(link.href)} className={current ? "current" : ""} aria-current={current ? "page" : undefined}>
                {(hovered ?? (current ? link.href : null)) === link.href && (
                  <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 480, damping: 36 }} />
                )}
                <span className="nav-pill-label">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link className="nav-cta" href="/#get-started">
          Get early access <ArrowUpRight size={16} />
        </Link>

        <button
          className="mobile-menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            {[...links, { label: "Get early access", href: "/#get-started" }].map((link, i) => (
              <motion.div key={link.href} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                <Link href={link.href} onClick={() => setOpen(false)} className={link.href === "/#get-started" ? "mobile-nav-cta" : ""}>
                  {link.label} {link.href === "/#get-started" && <ArrowUpRight size={16} />}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
