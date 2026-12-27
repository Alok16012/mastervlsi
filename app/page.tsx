import Link from "next/link";
import ChipDie from "@/components/ChipDie";
import InternshipForm from "@/components/InternshipForm";
import Logo from "@/components/Logo";
import TrackAnimation from "@/components/TrackAnimation";
import { CtaBand, Marquee } from "@/components/ui";
import { advantages, heroStats } from "@/lib/data";
import { brochureHref, categories, courses } from "@/lib/syllabus";

const demand = [
  { tag: "3Y", title: "Experience-level skills from day one", body: "Own a testbench, debug failing regressions and close coverage — the work of a 2–3 year engineer." },
  { tag: "SoC", title: "SoC-level understanding", body: "Clocking, reset, interrupts, cache, boot flow and the hardware–software interface." },
  { tag: "PCIe", title: "High-speed protocols", body: "PCIe Gen1–Gen7, USB and CXL: LTSSM, TLP/DLLP, enumeration and power management." },
  { tag: "DDR", title: "Memory and networking", body: "DDR3/4/5 with DFI and calibration, and Ethernet MAC, PCS and PHY." },
  { tag: "UVM", title: "A real verification flow", body: "UVM, test planning, regression, coverage closure and gate-level simulation." },
];

const comparison: [string, string, string][] = [
  ["PCIe Gen1–Gen7 in depth", "Full module", "Overview at best"],
  ["DDR (DFI, calibration)", "Full module", "Rarely taught"],
  ["Ethernet (MAC, PCS, PHY)", "Full module", "Rarely taught"],
  ["SoC, ARM and boot flow", "Full module", "Usually skipped"],
  ["AMBA incl. ACE, plus CXL, USB", "All covered", "APB / AHB / AXI only"],
  ["Lab access", "24/7", "Fixed lab hours"],
  ["Code reviews", "1-on-1 by mentors", "Batch-level only"],
  ["Mock interviews", "Every week", "Before placement only"],
  ["Support after the offer", "First year on the job", "Ends at the offer"],
];

const heroChecks = [
  "RTL design & Verilog",
  "SystemVerilog & UVM",
  "AMBA, PCIe, USB, DDR & Ethernet",
  "Live mentor-led cohorts",
  "24/7 lab access",
];

const statIcons = [
  "M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  "M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5",
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  "M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10",
];

function StatIcon({ i }: { i: number }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={statIcons[i % statIcons.length]} />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* ── Hero (video background) ───────────────────────── */}
      <section className="hero-video overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/hero-poster.jpg" alt="" className="hero-poster" aria-hidden="true" />
        <video autoPlay muted loop playsInline preload="auto" poster="/media/hero-poster.jpg" aria-hidden="true">
          <source src="/media/hero-bg.mp4" type="video/mp4" />
        </video>

        <div className="wrap relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center pt-8 pb-24 lg:pt-10 lg:pb-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#dcd8fb] bg-white px-4 py-1.5 text-[0.82rem] font-semibold tracking-[0.03em] text-volt-deep shadow-sm">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Cohort 2026 · Design Verification enrolling now
            </p>
            <h1 className="display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.06] tracking-[-0.025em] text-[#0a1a3a]">
              We don&apos;t sell certificates.
              <span className="block text-volt">We ship engineers.</span>
            </h1>
            <p className="mt-6 max-w-[34rem] border-l-4 border-gold pl-5 text-[clamp(1rem,1.3vw,1.18rem)] leading-relaxed text-[#3d4550]">
              RTL, SystemVerilog, UVM and the protocols silicon teams actually hire for — taught
              lab-first by working industry mentors in Bangalore, with RTL reviews, regression debug
              and interview prep built into every cohort.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link href="/demo" className="btn-pill btn-gold">
                Book a free demo
                <span className="pill-arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/courses" className="btn-pill btn-outline-light">
                Explore the curriculum
                <span className="pill-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
            <a href="#internship" className="inline-flex items-center gap-2 mt-5 text-[0.95rem] font-semibold text-[#1b2124] hover:text-volt">
              <span className="rounded-full bg-gold text-navy px-2 py-0.5 text-[0.72rem] font-bold uppercase tracking-[0.04em]">New</span>
              Looking for an internship? AICTE · VTU · MSME — apply here →
            </a>
          </div>

          {/* Laptop mockup */}
          <div className="hidden md:block w-full max-w-[560px] mx-auto lg:mr-0 [transform:perspective(1400px)_rotateY(-8deg)]">
            <div className="laptop-screen">
              <div className="laptop-display px-8 py-8 lg:px-10 lg:py-9">
                <div className="flex justify-center"><Logo height={58} /></div>
                <div className="mt-7 grid grid-cols-[auto_1fr] gap-6 items-center">
                  <div className="w-[120px] lg:w-[150px]"><ChipDie /></div>
                  <ul className="space-y-3">
                    {heroChecks.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 text-[0.95rem] font-semibold leading-snug">
                        <span className="mt-0.5 grid place-items-center w-5 h-5 rounded bg-volt text-white text-[0.75rem] shrink-0" aria-hidden="true">✓</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="laptop-base" />
          </div>
        </div>

        <svg className="hero-curve" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 90V60C360 92 760 98 1100 40 1240 16 1360 6 1440 0V90z" fill="currentColor" />
        </svg>
      </section>

      {/* ── Stats strip ───────────────────────────────────── */}
      <section className="bg-white relative">
        <div className="wrap">
          <dl className="relative -mt-14 lg:-mt-16 grid grid-cols-2 lg:grid-cols-4 rounded-2xl bg-white shadow-[0_18px_50px_rgba(10,26,58,0.12)] border border-edge lg:divide-x divide-edge">
            {heroStats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-4 px-6 py-6 lg:px-8 lg:py-7">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-[#fff7e0] text-gold-hot shrink-0" aria-hidden="true">
                  <StatIcon i={i} />
                </span>
                <div className="flex flex-col-reverse">
                  <dt className="text-[0.92rem] text-slate font-medium">{s.label}</dt>
                  <dd className="display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-none text-navy mb-1">{s.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Internship ────────────────────────────────────── */}
      <section id="internship" className="bg-white scroll-mt-28 pt-8 pb-4 lg:pt-10">
        <div className="wrap">
          <div className="rounded-3xl border border-[#dfe3f7] bg-gradient-to-br from-[#f5f4ff] to-[#eef4ff] text-[#1b2124] p-6 lg:p-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center [&>*]:min-w-0">
            <div>
              <p className="inline-flex rounded-full bg-gold text-navy px-3 py-1 text-[0.75rem] font-bold uppercase tracking-[0.05em]">Internships</p>
              <h2 className="display t-2 mt-3">
                AICTE, VTU, MSME and university internships at <span className="text-volt">MasterVLSI.</span>
              </h2>
              <p className="mt-3 text-[#3d4550] text-[0.95rem] leading-relaxed">
                Looking for an internship? Apply here. Fill in your details and download your
                internship offer letter instantly.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {["AICTE", "VTU", "MSME", "Other universities"].map((t) => (
                  <li key={t} className="rounded-full border border-[#dcd8fb] bg-white px-3 py-1 text-[0.85rem] font-semibold">{t}</li>
                ))}
              </ul>
              <ul className="mt-4 grid gap-1.5 text-[0.9rem] text-[#3d4550]">
                <li>✓ VLSI Design & Verification projects with industry mentors</li>
                <li>✓ Lab access during the internship</li>
                <li>✓ Completion certificate on finishing your project</li>
              </ul>
            </div>
            <InternshipForm />
          </div>
        </div>
      </section>

      <Marquee />

      {/* ── Courses by track ───────────────────────────────── */}
      <section className="on-light section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <p className="eyebrow">Courses</p>
              <h2 className="display t-1 mt-2">{courses.length} courses. One clear path for your stage.</h2>
              <p className="mt-2 max-w-2xl text-slate">
                Every course has a full module-wise syllabus, hands-on builds, interview questions and debug cases.
              </p>
            </div>
            <Link href="/courses" className="arrow-link">Not sure where to start? See the path for your stage →</Link>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/courses#${c.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-edge bg-white px-4 py-3.5 text-[#1b2124] transition hover:-translate-y-0.5 hover:border-volt hover:shadow-[0_10px_28px_rgba(90,75,218,0.12)]"
                >
                  <TrackAnimation track={c.name} className="-mx-4 -mt-3.5 mb-2.5 border-b border-edge" />
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-bold">{c.name}</span>
                    <span className="rounded-full bg-[#ecebff] px-2 py-0.5 text-[0.75rem] font-bold text-volt-deep">{c.count}</span>
                  </span>
                  <span className="mt-1 text-[0.84rem] leading-snug text-[#5f6570]">{c.blurb}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/courses#all-courses" className="flex h-full flex-col justify-center rounded-2xl bg-volt px-4 py-3.5 text-white hover:bg-volt-deep">
                <span className="font-bold">Browse all {courses.length} courses →</span>
                <span className="mt-1 text-[0.84rem] text-white/85">Search any topic and open its syllabus.</span>
              </Link>
            </li>
            <li>
              <a href={brochureHref} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col justify-center rounded-2xl border border-[#f5d68a] bg-[#fff8e6] px-4 py-3.5 text-[#1b2124] hover:border-gold-hot">
                <span className="font-bold">Detailed syllabus (PDF) ↓</span>
                <span className="mt-1 text-[0.84rem] text-[#5f6570]">All 50 courses, one page each.</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* ── How we teach ───────────────────────────────────── */}
      <section className="bg-white section">
        <div className="wrap grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-stretch">
          <div>
            <p className="eyebrow">How we teach</p>
            <h2 className="display t-1 mt-2">You learn it, build it, break it, then debug it.</h2>
            <ol className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {[
                ["See it", "Every topic starts with a picture and a one-minute video, so you know what it is for."],
                ["Build it", "You write the design or the testbench yourself, starting from an empty file."],
                ["Break it", "We give you a version with a fault. You find it with a method, not by luck."],
                ["Explain it", "You answer the interview questions on the same topic before moving ahead."],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-3 rounded-2xl border border-edge bg-white p-4 text-[#1b2124]">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#ecebff] text-[0.85rem] font-bold text-volt-deep">{i + 1}</span>
                  <span>
                    <span className="block font-bold">{t}</span>
                    <span className="block text-[0.88rem] leading-snug text-[#5f6570]">{b}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-[#dfe3f7] bg-gradient-to-br from-[#f5f4ff] to-[#eef4ff] p-6 text-[#1b2124] flex flex-col">
            <p className="text-[0.75rem] font-bold uppercase tracking-[0.05em] text-volt">Your trainer</p>
            <p className="mt-2 text-[1.4rem] font-bold">Nitesh</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-[#3d4550]">
              More than 13 years in design verification. He has worked at Intel, Qualcomm, SanDisk and AMD,
              and teaches from the bugs he has debugged.
            </p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {["Intel", "Qualcomm", "SanDisk", "AMD"].map((c) => (
                <li key={c} className="rounded-full border border-[#dcd8fb] bg-white px-3 py-1 text-[0.82rem] font-semibold">{c}</li>
              ))}
            </ul>
            <Link href="/demo" className="btn-pill btn-gold mt-6 self-start">
              Attend a free demo class
              <span className="pill-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why we're different ────────────────────────────── */}
      <section className="on-dark section">
        <div className="wrap">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <p className="eyebrow">Why MasterVLSI is different</p>
            <h2 className="display t-1 mt-3">
              Companies now expect freshers to work like a <span className="text-volt">3-year engineer.</span> We train you for that bar.
            </h2>
            <p className="lede muted mt-3 mx-auto">
              Hiring teams want SoC understanding and real protocol depth — PCIe, DDR, Ethernet — not just
              Verilog and APB. Very few institutes teach these. We teach all of them, hands-on.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] items-start [&>*]:min-w-0">
            {/* Industry demand */}
            <div>
              <h3 className="t-3 mb-3">What the industry is hiring for today</h3>
              <ul className="grid gap-2">
                {demand.map((d) => (
                  <li key={d.title} className="flex items-center gap-3 rounded-xl bg-white border border-edge px-3.5 py-2.5">
                    <span className="grid place-items-center w-11 h-9 rounded-lg bg-[#ecebff] text-volt text-[0.8rem] font-bold shrink-0" aria-hidden="true">{d.tag}</span>
                    <div>
                      <p className="font-semibold leading-snug">{d.title}</p>
                      <p className="text-[0.85rem] text-slate leading-snug">{d.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Comparison table */}
            <div>
              <h3 className="t-3 mb-3">MasterVLSI vs typical VLSI institutes</h3>
              <div className="overflow-x-auto rounded-xl border border-edge bg-white">
                <table className="w-full min-w-[520px] text-[0.92rem]">
                  <caption className="sr-only">Comparison of MasterVLSI with typical VLSI training institutes</caption>
                  <thead>
                    <tr className="bg-[#f1efff] text-[#1b2124] text-left">
                      <th scope="col" className="px-4 py-3 font-semibold">What you get</th>
                      <th scope="col" className="px-4 py-3 font-semibold text-volt-deep">MasterVLSI</th>
                      <th scope="col" className="px-4 py-3 font-semibold text-[#5f6570]">Typical institutes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map(([what, us, them]) => (
                      <tr key={what} className="border-t border-edge">
                        <th scope="row" className="px-4 py-2.5 text-left font-medium">{what}</th>
                        <td className="px-4 py-2.5 font-semibold text-[#15803d]">✓ {us}</td>
                        <td className="px-4 py-2.5 text-slate">{them}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-wrap gap-3 mt-5">
                <Link href="/courses" className="btn btn-primary btn-sm">See the full curriculum →</Link>
                <Link href="/placements" className="btn btn-ghost btn-sm">See recent placements</Link>
              </div>
            </div>
          </div>

          <h3 className="t-3 mt-8 mb-3 text-center">Every cohort runs like a small design house</h3>
          <div className="cells grid gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a, i) => (
              <div key={a.title} className="bg-white text-[#1b2124] px-4 py-3 h-full">
                <p className="font-semibold text-[0.95rem]">
                  <span className="mono text-[0.78rem] text-volt mr-2">{String(i + 1).padStart(2, "0")}</span>
                  {a.title}
                </p>
                <p className="text-slate mt-0.5 text-[0.85rem] leading-snug">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
