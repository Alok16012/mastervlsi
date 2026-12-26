import type { Metadata } from "next";
import Link from "next/link";
import CourseCatalog from "@/components/CourseCatalog";
import LearningPaths from "@/components/LearningPaths";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { modules, tools, verificationLevels } from "@/lib/data";
import { brochureHref, categories, courses } from "@/lib/syllabus";

export const metadata: Metadata = {
  title: "VLSI Courses & Detailed Syllabus — Verification, RTL, Protocols, Physical Design",
  description:
    "50 VLSI courses with full module-wise syllabus: digital design, Verilog, SystemVerilog, UVM, AMBA, PCIe, CXL, DDR, Ethernet, SoC, GLS, formal, DFT, physical design, analog layout and scripting.",
};

const tracks = [
  { name: "Design Verification", icon: "M6 6h12v12H6zM9 9h6v6H9zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" },
  { name: "RTL Design", icon: "M4 4h16v16H4zM8 8h3v3H8zM13 13h3v3h-3zM11 9.5h3.5V13" },
  { name: "Physical Design", icon: "M4 8h16M4 12h16M4 16h16M7 8V6a5 5 0 0 1 10 0v2" },
  { name: "DFT", icon: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" },
  { name: "Analog Design", icon: "M4 4h16v16H4zM6 15l3-5 3 4 2-3 4 5" },
];

export default function Courses() {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title={<>Industry-Ready VLSI &amp; Semiconductor <span className="text-volt">Training Programs.</span></>}
        lede="Build your semiconductor career with comprehensive training in Design Verification, RTL Design, Physical Design, DFT and Analog Design. Gain hands-on experience, industry-relevant technical skills and expert mentorship to meet evolving semiconductor industry requirements."
      >
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-4xl">
          {tracks.map((t) => (
            <li key={t.name} className="flex flex-col items-center gap-2 rounded-xl bg-white border border-edge px-3 py-4 text-center text-[0.92rem] font-semibold shadow-[0_2px_8px_rgba(27,33,36,0.04)]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a4bda" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={t.icon} />
              </svg>
              {t.name}
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <Link href="/demo" className="btn btn-primary">Book a Free Demo →</Link>
          <Link href="#all-courses" className="btn btn-ghost">Explore All Courses</Link>
          <a href={brochureHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Download Syllabus (PDF)</a>
        </div>
      </PageHero>

      <section className="on-mist section">
        <div className="wrap">
          <SectionHead
            eyebrow="Where are you today?"
            title="Pick your stage. We suggest the order."
            lede="Each path lists the courses to take, one after another. Click any course to see its full syllabus."
          />
          <LearningPaths />
        </div>
      </section>

      <section id="all-courses" className="on-light section scroll-mt-28">
        <div className="wrap">
          <SectionHead
            eyebrow="All courses"
            title={`${courses.length} courses in ${categories.length} tracks.`}
            lede="Every course has its own page with modules, topics, hands-on builds, interview questions and debug cases."
            action={
              <a href={brochureHref} target="_blank" rel="noopener noreferrer" className="arrow-link">
                Download the detailed syllabus (PDF) →
              </a>
            }
          />
          <CourseCatalog />
          <Link href="/curriculum" className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-edge bg-[#f5f4ff] px-5 py-4 text-[#1b2124] hover:border-volt">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#ecebff] font-extrabold text-volt-deep">{modules.length}</span>
            <span className="flex-1 min-w-[220px]">
              <span className="block font-bold">Flagship: complete Design Verification program</span>
              <span className="block text-[0.88rem] text-[#5f6570]">All {modules.length} modules, from digital design to SoC and industry projects, on one printable sheet.</span>
            </span>
            <span className="font-semibold text-volt-deep">View program →</span>
          </Link>
        </div>
      </section>

      <section className="on-dark section">
        <div className="wrap grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow">Tools and environment</p>
            <h2 className="display t-2 mt-3">You graduate on the stack your manager uses.</h2>
            <p className="text-slate mt-2 text-[0.95rem]">
              Simulators from all three major EDA vendors, plus Linux, Git, Makefiles and diff tools.
            </p>
          </div>
          <div className="grid gap-3">
            <ul className="flex flex-wrap gap-1.5">
              {tools.map((t) => (
                <li key={t.name} className="rounded-lg bg-white border border-edge px-3 py-1.5 text-[0.88rem] text-[#1b2124]">
                  <span className="font-semibold">{t.name}</span> <span className="text-[#5f6570]">· {t.vendor}</span>
                </li>
              ))}
            </ul>
            <p className="text-[0.85rem] font-semibold text-[#5f6570]">
              Verification levels: <span className="text-[#1b2124]">{verificationLevels.join(" · ")}</span>
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
