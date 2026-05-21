"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Project = {
  num: string;
  title: string;
  client: string;
  year: string;
  role: string;
  url?: string;
  description: string;
  stack: string[];
  highlights: string[];
  accent: string;
  preview: React.ReactNode;
};

const projects: Project[] = [
  {
    num: "01",
    title: "Geodata World Services",
    client: "Geodata · Corporate Website",
    year: "2026",
    role: "Design + Build + Deploy",
    url: "geodata-web-ruddy.vercel.app",
    description:
      "A full corporate rebuild for one of Abuja's most established geospatial and real estate developers. The site organises a sprawling portfolio across Residential, Commercial, Federal Government, State Government, and World Bank projects, then folds in active sales infrastructure for the Southern Bridge City development.",
    stack: [
      "Next.js 14",
      "Tailwind",
      "GSAP",
      "TypeScript",
      "Mapbox",
      "Cloudinary",
      "Resend",
      "Cal.com",
      "Vercel",
    ],
    highlights: [
      "Interactive MREIF mortgage quiz that qualifies buyers in real time",
      "Construction updates feed with adaptive HLS video streaming (Cloudinary)",
      "Mapbox property maps across every project category",
      "Resend-powered email flows: contact, newsletter, viewing confirmations",
      "Cal.com integration for property viewing bookings",
      "Admin-controlled publishing for site updates and blog",
    ],
    accent: "#FF4D1C",
    preview: <GeodataPreview />,
  },
  {
    num: "02",
    title: "Southern Bridge City",
    client: "SY Realty · Property Marketing",
    year: "2025",
    role: "Brand + Site + Calculator",
    description:
      "Anchor listing for my own agency. A single-page property marketing site for a 321-unit MREIF-eligible development, paired with a custom React mortgage eligibility calculator that walks buyers through their financing options before they ever pick up the phone.",
    stack: ["React", "HTML/CSS/JS", "GSAP", "Adobe Illustrator", "WhatsApp API"],
    highlights: [
      "Scroll-reveal animations and interactive typology panels for 5 unit types",
      "MREIF mortgage calculator: 3 buyer flows (salaried, diaspora, cash), live FX conversion, equity slider",
      "Contextual floating WhatsApp widget that pre-fills messages based on scroll position",
      "Full SY Realty brand identity designed in Illustrator: navy and gold palette, serif and sans pairing",
      "₦110M–₦220M price band across 321 units, 5% commission per closed sale",
    ],
    accent: "#D4FF3F",
    preview: <SBCPreview />,
  },
  {
    num: "03",
    title: "Geodata First & Second Sites",
    client: "Geodata · Web Presence",
    year: "2022 – 2023",
    role: "Front-end Engineer",
    description:
      "The early Geodata web builds. The first site put the company on the map online and lifted monthly leads by 150%. The second was a visual refresh that hardened the brand's credibility in the geospatial sector.",
    stack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    highlights: [
      "First site: 150% increase in monthly leads for geospatial services",
      "Second site: visually refreshed design improving engagement and brand image",
      "Hand-coded responsive layouts before moving to component-based frameworks",
    ],
    accent: "#1B3A8B",
    preview: <EarlySitesPreview />,
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project-block").forEach((block) => {
        gsap.from(block.querySelectorAll(".project-reveal"), {
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: block,
            start: "top 75%",
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="work" className="relative bg-ink text-bone py-32 md:py-48">
      {/* Section header */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-24">
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-bone/50 mb-4">
              [ 02 ] Selected work
            </div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display font-black leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,8vw,7rem)]">
              The receipts<span className="text-electric">.</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Projects */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 space-y-32 md:space-y-48">
        {projects.map((p, i) => (
          <ProjectBlock key={p.num} project={p} flipped={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function ProjectBlock({ project, flipped }: { project: Project; flipped: boolean }) {
  return (
    <article className="project-block grid grid-cols-12 gap-6 lg:gap-12">
      {/* Visual */}
      <div
        className={`project-reveal col-span-12 lg:col-span-7 ${
          flipped ? "lg:order-2" : ""
        }`}
      >
        <div
          className="project-card relative aspect-[4/3] overflow-hidden border border-bone/15"
          style={{ background: `linear-gradient(135deg, ${project.accent}15, transparent)` }}
        >
          <div className="project-card-image w-full h-full">{project.preview}</div>
          {/* Number overlay */}
          <div className="absolute top-6 left-6 font-display italic text-[120px] leading-none text-bone/15 select-none pointer-events-none">
            {project.num}
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className={`col-span-12 lg:col-span-5 flex flex-col justify-center ${
          flipped ? "lg:order-1" : ""
        }`}
      >
        <div className="project-reveal font-mono text-[11px] uppercase tracking-[0.25em] text-bone/50 mb-4">
          {project.year} · {project.role}
        </div>
        <h3
          className="project-reveal font-display font-black leading-[0.95] tracking-[-0.02em] text-[clamp(2rem,4vw,3.5rem)] mb-3"
          style={{ color: project.accent }}
        >
          {project.title}
        </h3>
        <div className="project-reveal font-display italic text-xl text-bone/70 mb-6">
          {project.client}
        </div>
        {project.url && (
          <a
            href={`https://${project.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="project-reveal inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/80 hover:text-electric mb-6 self-start"
          >
            <span>↗</span>
            {project.url}
          </a>
        )}
        <p className="project-reveal font-sans text-[15px] leading-relaxed text-bone/80 mb-8">
          {project.description}
        </p>

        <ul className="project-reveal space-y-2 mb-8">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex gap-3 font-sans text-sm text-bone/75 leading-relaxed">
              <span style={{ color: project.accent }} className="mt-1">●</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="project-reveal flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="px-3 py-1 border border-bone/25 font-mono text-[10px] uppercase tracking-[0.15em] text-bone/70"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

// ===== Preview SVGs =====

function GeodataPreview() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="600" fill="#0A0A0A" />
      {/* Browser chrome */}
      <rect x="40" y="40" width="720" height="520" rx="8" fill="#F5F1E8" />
      <rect x="40" y="40" width="720" height="36" rx="8" fill="#1a1a1a" />
      <circle cx="62" cy="58" r="5" fill="#FF4D1C" />
      <circle cx="80" cy="58" r="5" fill="#D4FF3F" />
      <circle cx="98" cy="58" r="5" fill="#5B1A6B" />
      <rect x="180" y="48" width="440" height="20" rx="4" fill="#0A0A0A" opacity="0.4" />
      <text x="200" y="62" fill="#F5F1E8" fontSize="11" fontFamily="monospace">geodata.com.ng</text>

      {/* Site nav */}
      <text x="64" y="118" fill="#0A0A0A" fontSize="22" fontFamily="serif" fontWeight="900">GEODATA</text>
      <text x="500" y="118" fill="#0A0A0A" fontSize="10" fontFamily="monospace">PROJECTS</text>
      <text x="580" y="118" fill="#0A0A0A" fontSize="10" fontFamily="monospace">MREIF</text>
      <text x="635" y="118" fill="#0A0A0A" fontSize="10" fontFamily="monospace">UPDATES</text>
      <text x="705" y="118" fill="#0A0A0A" fontSize="10" fontFamily="monospace">CONTACT</text>

      {/* Hero text */}
      <text x="64" y="220" fill="#0A0A0A" fontSize="64" fontFamily="serif" fontWeight="900">Building</text>
      <text x="64" y="290" fill="#0A0A0A" fontSize="64" fontFamily="serif" fontWeight="900" fontStyle="italic">Abuja.</text>

      {/* Pills */}
      <rect x="64" y="330" width="100" height="26" rx="13" fill="none" stroke="#0A0A0A" strokeWidth="1" />
      <text x="80" y="347" fill="#0A0A0A" fontSize="10" fontFamily="monospace">RESIDENTIAL</text>
      <rect x="172" y="330" width="100" height="26" rx="13" fill="#FF4D1C" />
      <text x="190" y="347" fill="#F5F1E8" fontSize="10" fontFamily="monospace">COMMERCIAL</text>
      <rect x="280" y="330" width="80" height="26" rx="13" fill="none" stroke="#0A0A0A" strokeWidth="1" />
      <text x="298" y="347" fill="#0A0A0A" fontSize="10" fontFamily="monospace">FEDERAL</text>

      {/* Project cards row */}
      <rect x="64" y="400" width="200" height="140" fill="#1B3A8B" />
      <rect x="280" y="400" width="200" height="140" fill="#D4FF3F" />
      <rect x="496" y="400" width="200" height="140" fill="#FF4D1C" />

      {/* Map dot overlay */}
      <circle cx="650" cy="200" r="40" fill="#FF4D1C" opacity="0.2" />
      <circle cx="650" cy="200" r="8" fill="#FF4D1C" />
    </svg>
  );
}

function SBCPreview() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1B3A57" />
          <stop offset="1" stopColor="#0A1F33" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#sky)" />

      {/* Logo + brand mark */}
      <text x="64" y="80" fill="#C9A96E" fontSize="32" fontFamily="serif" fontWeight="700" letterSpacing="2">SY REALTY</text>
      <line x1="64" y1="100" x2="200" y2="100" stroke="#C9A96E" strokeWidth="1" />
      <text x="64" y="118" fill="#F5F1E8" fontSize="9" fontFamily="serif" fontStyle="italic" opacity="0.6">Real Estate · Abuja</text>

      {/* Headline */}
      <text x="64" y="220" fill="#F5F1E8" fontSize="48" fontFamily="serif" fontStyle="italic" fontWeight="300">Southern Bridge</text>
      <text x="64" y="270" fill="#C9A96E" fontSize="48" fontFamily="serif" fontWeight="700">City.</text>

      {/* Typology rows */}
      <g fontFamily="serif" fontSize="13">
        <line x1="64" y1="320" x2="450" y2="320" stroke="#C9A96E" strokeWidth="0.5" opacity="0.4" />
        <text x="64" y="340" fill="#F5F1E8">Plot 7266 · 128 units</text>
        <text x="380" y="340" fill="#C9A96E">₦110M</text>

        <line x1="64" y1="360" x2="450" y2="360" stroke="#C9A96E" strokeWidth="0.5" opacity="0.4" />
        <text x="64" y="380" fill="#F5F1E8">Plot 7253 · 66 units</text>
        <text x="380" y="380" fill="#C9A96E">₦130M</text>

        <line x1="64" y1="400" x2="450" y2="400" stroke="#C9A96E" strokeWidth="0.5" opacity="0.4" />
        <text x="64" y="420" fill="#F5F1E8">Plot 7258 · 26 units</text>
        <text x="380" y="420" fill="#C9A96E">₦180M</text>

        <line x1="64" y1="440" x2="450" y2="440" stroke="#C9A96E" strokeWidth="0.5" opacity="0.4" />
        <text x="64" y="460" fill="#F5F1E8">Plot 7270 · 65 units</text>
        <text x="380" y="460" fill="#C9A96E">₦190M</text>
      </g>

      {/* Calculator panel */}
      <rect x="500" y="200" width="240" height="280" fill="#F5F1E8" />
      <text x="520" y="230" fill="#1B3A57" fontSize="11" fontFamily="monospace" letterSpacing="2">MORTGAGE</text>
      <text x="520" y="270" fill="#1B3A57" fontSize="28" fontFamily="serif" fontWeight="700">₦687,000</text>
      <text x="520" y="290" fill="#1B3A57" fontSize="10" fontFamily="serif" opacity="0.6">per month · 20yr · 9.75%</text>
      <rect x="520" y="320" width="200" height="6" fill="#1B3A57" opacity="0.15" />
      <rect x="520" y="320" width="120" height="6" fill="#C9A96E" />
      <text x="520" y="345" fill="#1B3A57" fontSize="9" fontFamily="monospace">EQUITY 20%</text>
      <rect x="520" y="430" width="200" height="32" fill="#1B3A57" />
      <text x="560" y="450" fill="#F5F1E8" fontSize="11" fontFamily="monospace" letterSpacing="2">RESERVE UNIT</text>

      {/* WhatsApp widget */}
      <circle cx="730" cy="540" r="24" fill="#25D366" />
      <text x="720" y="548" fill="#F5F1E8" fontSize="20">💬</text>
    </svg>
  );
}

function EarlySitesPreview() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="600" fill="#0A0A0A" />

      {/* Split layout */}
      <rect x="40" y="40" width="350" height="520" fill="#1B3A8B" />
      <rect x="410" y="40" width="350" height="520" fill="#F5F1E8" />

      {/* Left site */}
      <text x="70" y="100" fill="#F5F1E8" fontSize="14" fontFamily="monospace" letterSpacing="3">V1 · 2022</text>
      <text x="70" y="180" fill="#F5F1E8" fontSize="40" fontFamily="serif" fontWeight="900">Geo-</text>
      <text x="70" y="220" fill="#F5F1E8" fontSize="40" fontFamily="serif" fontWeight="900">spatial.</text>
      <line x1="70" y1="260" x2="200" y2="260" stroke="#F5F1E8" strokeWidth="2" />
      <text x="70" y="290" fill="#F5F1E8" fontSize="10" fontFamily="monospace" opacity="0.7">FIRST WEB PRESENCE</text>
      <text x="70" y="310" fill="#F5F1E8" fontSize="10" fontFamily="monospace" opacity="0.7">+150% MONTHLY LEADS</text>

      {/* Boxy 2022 layout */}
      <rect x="70" y="380" width="80" height="80" fill="#F5F1E8" opacity="0.15" />
      <rect x="160" y="380" width="80" height="80" fill="#F5F1E8" opacity="0.15" />
      <rect x="250" y="380" width="80" height="80" fill="#F5F1E8" opacity="0.15" />

      {/* Right site (V2) */}
      <text x="440" y="100" fill="#0A0A0A" fontSize="14" fontFamily="monospace" letterSpacing="3">V2 · 2023</text>
      <text x="440" y="190" fill="#0A0A0A" fontSize="44" fontFamily="serif" fontWeight="700">A refreshed</text>
      <text x="440" y="240" fill="#FF4D1C" fontSize="44" fontFamily="serif" fontStyle="italic">presence.</text>
      <text x="440" y="290" fill="#0A0A0A" fontSize="10" fontFamily="monospace" opacity="0.6">VISUAL REFRESH · BRAND TRUST</text>

      <rect x="440" y="320" width="290" height="2" fill="#0A0A0A" />
      <text x="440" y="350" fill="#0A0A0A" fontSize="12" fontFamily="serif">→ Improved engagement</text>
      <text x="440" y="380" fill="#0A0A0A" fontSize="12" fontFamily="serif">→ Modern brand image</text>
      <text x="440" y="410" fill="#0A0A0A" fontSize="12" fontFamily="serif">→ Geospatial credibility</text>
    </svg>
  );
}
