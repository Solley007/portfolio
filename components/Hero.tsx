"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.from(".eyebrow", { y: 30, opacity: 0, duration: 0.8 })
        .from(
          ".hero-line span",
          { y: "110%", duration: 1.1, stagger: 0.08 },
          "-=0.5"
        )
        .from(".hero-meta > *", { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.6")
        .from(".hero-side", { x: 40, opacity: 0, duration: 1 }, "-=0.8")
        .from(".hero-orbit", { scale: 0, rotation: -180, duration: 1.4, ease: "elastic.out(1, 0.6)" }, "-=0.6");

      // Continuous rotation of the orbit badge
      gsap.to(".hero-orbit", {
        rotation: 360,
        duration: 22,
        repeat: -1,
        ease: "linear",
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-screen pt-32 pb-20 px-6 md:px-12 overflow-hidden"
    >
      {/* Background gradient blob */}
      <div
        className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #FF4D1C 0%, #D4FF3F 40%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6">
        {/* Eyebrow */}
        <div className="col-span-12 mb-8">
          <div className="eyebrow inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ink/60">
            <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
            Now booking · 2026
          </div>
        </div>

        {/* Main headline */}
        <div className="col-span-12 lg:col-span-9">
          <h1 className="font-display font-black leading-[0.85] tracking-[-0.03em] text-[clamp(3.5rem,11vw,11rem)]">
            <div className="hero-line headline-mask">
              <span>I build</span>
            </div>
            <div className="hero-line headline-mask">
              <span className="italic font-medium">interfaces</span>
            </div>
            <div className="hero-line headline-mask">
              <span>
                that <em className="not-italic text-electric">close</em>
              </span>
            </div>
            <div className="hero-line headline-mask">
              <span>deals.</span>
            </div>
          </h1>
        </div>

        {/* Side panel */}
        <div className="hero-side col-span-12 lg:col-span-3 flex flex-col justify-end gap-8">
          {/* Rotating badge */}
          <div className="hidden lg:flex items-center justify-center relative">
            <svg
              className="hero-orbit"
              width="160"
              height="160"
              viewBox="0 0 160 160"
            >
              <defs>
                <path
                  id="circle-path"
                  d="M 80, 80 m -64, 0 a 64,64 0 1,1 128,0 a 64,64 0 1,1 -128,0"
                  fill="none"
                />
              </defs>
              <text className="fill-ink font-mono text-[10px] uppercase tracking-[0.3em]">
                <textPath href="#circle-path">
                  Freelance · Web Dev · Abuja · Real Estate Tech ·
                </textPath>
              </text>
              <circle
                cx="80"
                cy="80"
                r="6"
                fill="#FF4D1C"
                style={{ transform: "translateY(-58px) translateX(0)" }}
              />
            </svg>
            <div className="absolute font-display italic text-2xl">est.</div>
          </div>

          {/* Description */}
          <p className="font-sans text-[15px] leading-relaxed text-ink/80 max-w-xs">
            Freelance web developer in Abuja. I ship production-grade Next.js
            sites for real estate and corporate clients. Built to look sharp.
            Engineered to convert.
          </p>
        </div>

        {/* Meta row */}
        <div className="hero-meta col-span-12 mt-16 lg:mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-ink/15 pt-8">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mb-2">
              Currently
            </div>
            <div className="font-display text-xl">Geodata · SY Realty</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mb-2">
              Stack
            </div>
            <div className="font-display text-xl">Next.js · React · TS</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mb-2">
              Based in
            </div>
            <div className="font-display text-xl">Abuja, Nigeria</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mb-2">
              Hire on
            </div>
            <div className="font-display text-xl">Upwork &amp; Direct</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40 flex flex-col items-center gap-2">
        <span>Scroll</span>
        <div className="w-px h-12 bg-ink/30" />
      </div>
    </section>
  );
}
