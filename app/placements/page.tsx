import type { Metadata } from "next";
import CompanyTabs from "@/components/CompanyTabs";
import PlacementCarousel from "@/components/PlacementCarousel";
import StoriesBanner from "@/components/StoriesBanner";
import { CtaBand, PageHero } from "@/components/ui";
import { journey, records, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Placements — Where MasterVLSI Engineers Work",
  description:
    "Placement outcomes at MasterVLSI: hiring companies, alumni offers, standout achievements and the four-step placement journey.",
};

export default function Placements() {
  return (
    <>
      <PageHero
        eyebrow="Outcomes"
        title={<>Where our engineers <span className="text-volt">work today.</span></>}
        lede="Placement starts within 30–45 days of completing the core modules. Below is the proof — the records, the names, the companies and the process."
      >
        <div className="cells grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {records.map((r) => (
            <div key={r.label} className="bg-white text-[#1b2124] px-4 py-3">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.04em] text-[#5f6570]">{r.label}</p>
              <p className="display text-[1.6rem] mt-0.5 text-volt-deep leading-tight">{r.figure}</p>
              <p className="font-semibold text-[0.95rem]">{r.name}</p>
              <p className="text-[#5f6570] text-[0.82rem] leading-snug">{r.detail}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="on-light section">
        <div className="wrap">
          <StoriesBanner />
          <PlacementCarousel wide />
        </div>
      </section>

      <section className="on-dark section">
        <div className="wrap grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <p className="eyebrow">Hiring companies</p>
            <h2 className="display t-2 mt-3 mb-4">Alumni currently shipping silicon at these companies.</h2>
            <CompanyTabs />
          </div>
          <div>
            <p className="eyebrow">The process</p>
            <h2 className="display t-2 mt-3 mb-4">From cohort intake to offer letter.</h2>
            <ol className="grid gap-2">
              {journey.map((j) => (
                <li key={j.n} className="flex gap-3 rounded-xl bg-white border border-edge px-4 py-3 text-[#1b2124]">
                  <span className="display text-xl text-volt-deep w-7 shrink-0">{j.n}</span>
                  <span>
                    <span className="block font-semibold text-[0.95rem]">{j.title}</span>
                    <span className="block text-[#5f6570] text-[0.85rem] leading-snug">{j.body}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-[0.9rem] font-semibold">
              <a href="/media/placements-poster.jpg" target="_blank" rel="noopener noreferrer" className="text-volt-deep underline underline-offset-4">Official placements poster ↗</a>
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="text-volt-deep underline underline-offset-4">Google reviews ↗</a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Ready to join the next cohort?" body="Sit in on a free demo class. A counsellor will call or WhatsApp you back." />
    </>
  );
}
