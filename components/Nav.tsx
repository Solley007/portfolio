"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3 bg-bone/85 backdrop-blur-md border-b border-ink/10" : "py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#top" className="font-display text-2xl font-black tracking-tight">
          SY<span className="text-electric">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-10 font-mono text-[11px] uppercase tracking-[0.2em]">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-electric transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-bone font-mono text-[11px] uppercase tracking-[0.2em] hover:bg-electric transition-colors"
        >
          Let&apos;s build
          <span aria-hidden>→</span>
        </a>
      </div>
    </nav>
  );
}
