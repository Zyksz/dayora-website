import Link from "next/link";
import { Instagram, Heart, Sparkles, ArrowUpRight } from "lucide-react";

const footerLinks = [
  { title: "Explore", links: [{ label: "Quick tour", href: "/#tour" }, { label: "All features", href: "/features" }, { label: "Theme Studio", href: "/#themes" }, { label: "Card Studio", href: "/cards" }, { label: "Places", href: "/#places" }] },
  { title: "Dayora", links: [{ label: "Pricing", href: "/pricing" }, { label: "Get early access", href: "/#get-started" }, { label: "AI sidekick", href: "/#ai" }, { label: "Together", href: "/#together" }] },
  { title: "Say hello", links: [{ label: "Instagram", href: "https://instagram.com" }, { label: "Contact", href: "mailto:hello@dayora.app" }] }
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <Link className="brand footer-brand" href="/"><span className="brand-mark"><Sparkles size={19} /></span><span>dayora<span className="brand-period">.</span></span></Link>
          <p>A little home for all the days, people and places you want to keep close.</p>
          <a className="footer-social" href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
        </div>
        {footerLinks.map((group) => (
          <div className="footer-link-group" key={group.title}>
            <strong>{group.title}</strong>
            {group.links.map((link) => (
              link.href.startsWith("/") ? (
                <Link key={link.label} href={link.href}>{link.label}</Link>
              ) : (
                <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>
                  {link.label} {link.href.startsWith("http") ? <ArrowUpRight size={12} /> : null}
                </a>
              )
            ))}
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Dayora. Made with <Heart size={12} fill="currentColor" /> and a little sunshine.</span>
        <span>Every moment deserves to be remembered.</span>
      </div>
    </footer>
  );
}
