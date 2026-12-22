import type { Metadata } from "next";
import NearbyFinder from "@/components/NearbyFinder";
import { CtaBand, PageHero, SectionHead, fmtPhone, tel } from "@/components/ui";
import { neighbours, officeContacts, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Campus, Connectivity & PG Accommodation",
  description:
    "MasterVLSI campus in Udayanagar, Bangalore: nearest railway, metro and bus stops, nearby VLSI companies and PG accommodation with contact numbers.",
};


export default function Campus() {
  return (
    <>
      <PageHero
        eyebrow="Campus"
        title={<>Perfectly placed in Bengaluru&apos;s <span className="text-volt">silicon belt.</span></>}
        lede="Udayanagar, opposite Vinayaka Temple, near the Tin-Factory bus stop. Walk to the bus in 100 m, the railway station in 450 m and the metro in 500 m."
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Get directions ↗</a>
          <a href="#pg" className="btn btn-ghost">PG accommodation</a>
        </div>
      </PageHero>

      {/* Nearby locations + PGs, all in one place */}
      <section className="on-light section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow">Getting here &amp; staying nearby</p>
              <h2 className="display t-1 mt-3">Nearby locations, PGs and food.</h2>
            </div>
            <p className="text-[0.92rem] text-slate">
              Need help choosing a PG?{" "}
              {officeContacts.slice(0, 1).map((c, i) => (
                <span key={c.name}>
                  {i > 0 && " · "}
                  {c.name}{" "}
                  <a href={tel(c.phone)} className="mono font-semibold text-volt-deep">{fmtPhone(c.phone)}</a>
                </span>
              ))}
            </p>
          </div>
          <NearbyFinder />
        </div>
      </section>

      {/* Companies */}
      <section className="on-dark section">
        <div className="wrap">
          <SectionHead
            eyebrow="Silicon neighbours"
            title="VLSI companies in the same corridor."
            lede="East Bengaluru is where much of India's chip design happens. Product companies, EDA vendors and design-services firms all have offices within commuting distance of the institute."
          />
          <div className="border-t border-edge">
            {neighbours.map((g) => (
              <div key={g.type} className="grid gap-3 lg:grid-cols-[220px_1fr] py-4 border-b border-edge">
                <h3 className="t-3">
                  {g.type}
                  <span className="mono text-[0.72rem] text-volt ml-3 font-normal">{g.list.length}</span>
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {g.list.map((c) => (
                    <li key={c} className="px-2.5 py-1 rounded-full bg-white border border-edge text-[0.82rem] text-dim">{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Come and see the lab." body="Book a demo class and walk the floor before you decide." />
    </>
  );
}
