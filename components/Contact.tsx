"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="contact"
      className="relative bg-electric text-ink py-32 md:py-48 overflow-hidden"
    >
      {/* Decorative giant text */}
      <div
        aria-hidden
        className="absolute -bottom-20 -right-10 font-display italic font-black text-[35vw] leading-none text-ink/8 pointer-events-none select-none"
      >
        hi.
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3">
          <div className="contact-reveal font-mono text-[11px] uppercase tracking-[0.25em] text-ink/70 mb-4">
            [ 04 ] Contact
          </div>
        </div>

        <div className="col-span-12 md:col-span-9">
          <h2 className="contact-reveal font-display font-black leading-[0.85] tracking-[-0.03em] text-[clamp(3rem,10vw,9rem)] mb-12">
            Let&apos;s
            <br />
            <span className="italic font-light">make</span> something.
          </h2>

          <p className="contact-reveal font-sans text-lg md:text-xl text-ink/85 max-w-xl mb-12 leading-relaxed">
            Got a real estate site, a marketing landing page, a calculator,
            or a Next.js build in mind? Send the brief. I read every message.
          </p>

          <div className="contact-reveal grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
            <a
              href="mailto:yahayasuleiman18@gmail.com"
              className="group block p-6 bg-ink text-bone hover:bg-bone hover:text-ink transition-colors"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 mb-2">
                Email
              </div>
              <div className="font-display text-xl group-hover:underline">
                yahayasuleiman18@gmail.com
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                Best for project briefs →
              </div>
            </a>

            <a
              href="https://wa.me/2348060675163"
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 bg-ink text-bone hover:bg-bone hover:text-ink transition-colors"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 mb-2">
                WhatsApp
              </div>
              <div className="font-display text-xl group-hover:underline">
                +234 806 067 5163
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                Best for quick chats →
              </div>
            </a>
          </div>

          <div className="contact-reveal mt-12 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
            <a
              href="https://linkedin.com/in/suleimanyahyadev007"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              ↗ LinkedIn
            </a>
            <a
              href="https://github.com/Solley07"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              ↗ GitHub
            </a>
            <span>· Available worldwide</span>
            <span>· GMT+1 (Abuja)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
