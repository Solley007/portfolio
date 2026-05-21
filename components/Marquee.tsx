"use client";

const items = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind",
  "GSAP",
  "Mapbox",
  "Cloudinary",
  "Vercel",
  "Resend",
  "Cal.com",
];

export default function Marquee() {
  return (
    <div className="bg-ink text-bone py-6 overflow-hidden border-y border-ink">
      <div className="flex marquee-track whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center px-8">
            <span className="font-display italic text-3xl md:text-5xl font-light">
              {item}
            </span>
            <span className="text-electric text-4xl mx-8">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
