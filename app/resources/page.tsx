import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { glossary, playlists, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resources — Free VLSI Videos and Glossary",
  description:
    "Free MasterVLSI YouTube playlists on Verilog, SystemVerilog, UVM and AXI, plus a VLSI glossary of the terms you will meet in interviews.",
};

export default function Resources() {
  return (
    <>
      <PageHero
        eyebrow="Free learning"
        title={<>VLSI on YouTube. <span className="text-volt">Zero excuses.</span></>}
        lede="Videos organised by topic — Verilog basics through UVM and interview prep — from working industry mentors. Start anywhere, work at your own pace."
      >
        <a href={site.social.YouTube} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Subscribe on YouTube ↗
        </a>
      </PageHero>

      <section className="on-light section">
        <div className="wrap">
          <SectionHead eyebrow="Playlists" title="Pick a starting point." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {playlists.map((p) => (
              <a key={p.title} href={p.href} target="_blank" rel="noopener noreferrer" className="card !p-4 flex flex-col group">
                <span className="tag self-start">{p.tag}</span>
                <h3 className="t-3 mt-2.5">{p.title}</h3>
                <p className="text-slate mt-1 text-[0.9rem] leading-snug">{p.body}</p>
                <p className="mono text-[0.76rem] mt-auto pt-3 flex justify-between text-slate">
                  <span>{p.meta}</span>
                  <span className="text-volt-deep group-hover:translate-x-1 transition-transform">YouTube ↗</span>
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark section">
        <div className="wrap">
          <SectionHead
            eyebrow="Cheatsheet"
            title="VLSI glossary."
            lede="The acronyms that come up in every interview, in one line each."
          />
          <dl className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {glossary.map(([abbr, full, def]) => (
              <div key={abbr} className="rounded-xl bg-white border border-edge px-4 py-3 text-[#1b2124]">
                <dt className="flex items-baseline gap-2">
                  <span className="display text-lg text-volt-deep">{abbr}</span>
                  <span className="font-semibold text-[0.85rem]">{full}</span>
                </dt>
                <dd className="text-[#5f6570] text-[0.85rem] leading-snug mt-0.5">{def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand title="Ready for the live cohort?" body="Videos teach you the syntax. Mentors teach you the intent. Sit in on a free demo class." />
    </>
  );
}
