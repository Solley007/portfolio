"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".about-line", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
        },
      });
      gsap.from(".about-stat", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".about-stats",
          start: "top 80%",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="about"
      className="relative py-32 md:py-48 px-6 md:px-12"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6">
        {/* Section label */}
        <div className="col-span-12 md:col-span-3 mb-12 md:mb-0">
          <div className="sticky top-32">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink/50 mb-4">
              [ 01 ] About
            </div>
            <div className="font-display italic text-4xl text-ink/30">/01</div>
          </div>
        </div>

        {/* Big statement */}
        <div className="col-span-12 md:col-span-9">
          <div className="font-display font-light leading-[1.05] tracking-[-0.02em] text-[clamp(2rem,4.5vw,4rem)] space-y-2">
            <div className="about-line">
              I&apos;m <span className="font-black">Suleiman</span>, a developer
            </div>
            <div className="about-line">
              who treats <span className="scribble">conversion</span> as a
            </div>
            <div className="about-line">
              first-class concern, not an afterthought.
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-3xl">
            <p className="about-line font-sans text-base leading-relaxed text-ink/75">
              I build websites and applications where the design, the
              engineering, and the business outcome are inseparable. Most of
              my recent work sits at the intersection of real estate and
              software: corporate sites, property listings, mortgage
              calculators, and lead-capture infrastructure that moves the
              number that matters.
            </p>
            <p className="about-line font-sans text-base leading-relaxed text-ink/75">
              Software Engineering degree from the American University of
              Nigeria. MSc in progress at Nile University, researching
              lightweight orchestration for the Cloud-Edge-IoT continuum. Day
              job: Web Developer at Geodata. Side venture: founder of SY
              Realty.
            </p>
          </div>

          {/* Stats */}
          <div className="about-stats mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-ink/15 pt-10">
            <div className="about-stat">
              <div className="font-display font-black text-5xl md:text-6xl text-electric">
                4+
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60 mt-2">
                Years building
              </div>
            </div>
            <div className="about-stat">
              <div className="font-display font-black text-5xl md:text-6xl">
                321
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60 mt-2">
                Units marketed
              </div>
            </div>
            <div className="about-stat">
              <div className="font-display font-black text-5xl md:text-6xl">
                150<span className="text-electric">%</span>
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60 mt-2">
                Lead growth shipped
              </div>
            </div>
            <div className="about-stat">
              <div className="font-display font-black text-5xl md:text-6xl">
                ∞
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60 mt-2">
                Cups of coffee
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
