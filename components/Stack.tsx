"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stack = [
  {
    category: "Frontend",
    items: ["Next.js 14 (App Router)", "React 18", "TypeScript", "Tailwind CSS", "GSAP", "Responsive design"],
  },
  {
    category: "Integrations",
    items: ["Mapbox", "Cloudinary (HLS video)", "Resend (email)", "Cal.com", "WhatsApp API"],
  },
  {
    category: "Cloud & DevOps",
    items: ["Vercel", "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Git"],
  },
  {
    category: "Domain edge",
    items: [
      "Real estate marketing",
      "MREIF mortgage logic",
      "Term sheet analysis",
      "Brand identity (Illustrator)",
      "Conversion-focused copy",
    ],
  },
];

export default function Stack() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".stack-col", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="stack" className="relative py-32 md:py-48 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-12 gap-6 mb-20">
          <div className="col-span-12 md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink/50 mb-4">
              [ 03 ] Stack
            </div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-black leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,7vw,6rem)]">
              Tools of the
              <br />
              <span className="italic font-light">trade</span>
              <span className="text-electric">.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stack.map((col, i) => (
            <div key={col.category} className="stack-col">
              <div className="flex items-baseline gap-3 mb-6">
                <div className="font-mono text-[10px] text-electric">
                  0{i + 1}
                </div>
                <div className="font-display text-xl font-black">{col.category}</div>
              </div>
              <ul className="space-y-3 border-t border-ink/15 pt-6">
                {col.items.map((item) => (
                  <li
                    key={item}
                    className="font-sans text-[15px] text-ink/80 flex items-start gap-2"
                  >
                    <span className="text-ink/30">/</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
