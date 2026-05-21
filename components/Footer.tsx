export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-bone py-12 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
        <div>
          <div className="font-display font-black text-4xl">
            SY<span className="text-electric">.</span>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone/50 mt-2">
            Suleiman Yahya · Abuja, Nigeria
          </div>
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone/50">
          © {year} · Hand-built with Next.js + Tailwind + GSAP
        </div>
      </div>
    </footer>
  );
}
