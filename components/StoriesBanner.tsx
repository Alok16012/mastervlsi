import { site } from "@/lib/data";

// "Our Students, in Their Own Words." banner for the Placements page.
export default function StoriesBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#e2defc] bg-[linear-gradient(100deg,#f3f1ff_0%,#ffffff_45%,#eef2ff_100%)] mb-6">
      {/* Graduation cap, left */}
      <svg viewBox="0 0 200 170" className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-[170px] lg:w-[210px]" aria-hidden="true">
        <path d="M0 150 C60 120 120 150 200 130 V170 H0z" fill="#e7e3ff" />
        <path d="M100 30 182 62 100 94 18 62z" fill="#1e1b4b" />
        <path d="M58 78v30c0 14 84 14 84 0V78l-42 16z" fill="#312e81" />
        <path d="M168 68v34" stroke="#f5b820" strokeWidth="3" />
        <circle cx="168" cy="106" r="5" fill="#f5b820" />
        <rect x="70" y="120" width="96" height="20" rx="10" fill="#fff" stroke="#e5e7eb" transform="rotate(-12 118 130)" />
        <path d="M112 118c6 8 6 18 0 26" stroke="#f5b820" strokeWidth="5" fill="none" transform="rotate(-12 118 130)" />
      </svg>

      {/* Classroom screen, right */}
      <div className="hidden lg:block absolute right-0 inset-y-0 w-[240px] bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,#c7d2fe_35%,#818cf8_100%)]" aria-hidden="true">
        <div className="absolute right-6 top-1/2 -translate-y-1/2 w-[170px] rounded-lg bg-white/95 px-4 py-5 shadow-lg">
          <p className="font-bold text-[#312e81] text-lg leading-none">MasterVLSI</p>
          <p className="mt-2 text-[0.78rem] italic text-[#4f46e5]">Build · Learn · Get Placed</p>
        </div>
      </div>

      <div className="relative px-6 py-7 md:px-[180px] lg:px-[250px] lg:py-8 text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-[#ecebff] border border-[#d9d4ff] pl-1.5 pr-4 py-1 text-[0.82rem] font-bold uppercase tracking-[0.04em] text-[#4f2fe0]">
          <span className="grid place-items-center w-6 h-6 rounded-full bg-[#4f2fe0] text-white text-[0.6rem]" aria-hidden="true">▶</span>
          Student stories
        </p>
        <h2 className="relative display mt-4 text-[clamp(1.8rem,3.4vw,2.7rem)] text-[#1e1b4b]">
          <span className="absolute -left-2 -top-2 text-gold text-2xl hidden sm:inline" aria-hidden="true">⟋</span>
          Our Students,{" "}
          <span className="sm:whitespace-nowrap bg-[linear-gradient(90deg,#7c3aed,#a855f7)] bg-clip-text text-transparent">in Their Own Words.</span>
          <span className="absolute -right-2 -top-2 text-gold text-2xl hidden sm:inline" aria-hidden="true">⟍</span>
        </h2>
        <svg viewBox="0 0 300 12" className="mx-auto mt-2 w-[260px] h-3" aria-hidden="true">
          <path d="M2 9C80 2 220 2 298 8" stroke="#f5b820" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
        <p className="mt-4 mx-auto max-w-[44rem] text-[1.02rem] leading-relaxed text-[#3d3d3d]">
          Hear directly from our placed alumni and current students as they share their learning
          experiences, career journeys and success stories at MasterVLSI.
        </p>
        <a href={site.social.YouTube} target="_blank" rel="noopener noreferrer" className="arrow-link mt-5">
          Watch student videos on YouTube ↗
        </a>
      </div>
    </div>
  );
}
