"use client";

import { useState } from "react";
import { connectivity, food, pgs, site } from "@/lib/data";

const tel = (n: string) => `tel:+91${n}`;
const fmtPhone = (n: string) => `${n.slice(0, 5)} ${n.slice(5)}`;

const transit = [
  { key: "rail", label: "Railway stations", rows: connectivity.rail },
  { key: "metro", label: "Metro stations", rows: connectivity.metro },
  { key: "bus", label: "Bus stops", rows: connectivity.bus },
] as const;

const pgOptions = [
  { key: "Boys PG", label: "Boys PG" },
  { key: "Girls PG", label: "Girls PG" },
  { key: "Co-living PG", label: "Co-living PG" },
  { key: "Veg food", label: "Veg food" },
  { key: "Non-veg food", label: "Non-veg food" },
] as const;

function Select<T extends string>({
  id, label, value, onChange, options,
}: {
  id: string; label: string; value: T; onChange: (v: T) => void; options: readonly { key: T; label: string }[];
}) {
  return (
    <div className="relative mt-3">
      <label htmlFor={id} className="sr-only">{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full appearance-none rounded-lg border border-edge-2 bg-white pl-3.5 pr-9 py-2.5 font-semibold text-[0.95rem] text-[#1b2124] cursor-pointer focus:border-volt"
      >
        {options.map((o) => (
          <option key={o.key} value={o.key}>{o.label}</option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[0.7rem] text-slate" aria-hidden="true">▼</span>
    </div>
  );
}

export default function NearbyFinder() {
  const [mode, setMode] = useState<(typeof transit)[number]["key"]>("rail");
  const [pg, setPg] = useState<(typeof pgOptions)[number]["key"]>("Boys PG");

  const rows = transit.find((t) => t.key === mode)!.rows;
  const pgGroup = pgs.find((g) => g.group === pg);
  const foodList = food.filter((f) => f.type === pg);

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {/* Nearby locations */}
      <div className="card !p-5 flex flex-col lg:min-h-[510px]">
        <h3 className="t-3">Nearby locations</h3>
        <Select id="nearby-filter" label="Filter nearby locations" value={mode} onChange={setMode} options={transit.map((t) => ({ key: t.key, label: t.label }))} />
        <ul className="mt-3 flex-1" aria-live="polite">
          {rows.map(([name, dist]) => (
            <li key={name} className="flex justify-between gap-4 py-2.5 border-b border-rule last:border-0 text-[0.95rem]">
              <span>{name}</span>
              <span className="mono text-volt-deep whitespace-nowrap font-semibold">{dist}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[0.78rem] text-slate">Approximate road distances from the MasterVLSI building.</p>
      </div>

      {/* PG accommodation */}
      <div id="pg" className="card !p-5 flex flex-col lg:min-h-[510px] scroll-mt-28">
        <h3 className="t-3">PG &amp; food</h3>
        <Select id="pg-filter" label="Filter PG and food options" value={pg} onChange={setPg} options={pgOptions} />
        <ul className="mt-3 flex-1" aria-live="polite">
          {pgGroup?.list.map((p) => (
            <li key={p.name} className="flex justify-between items-start gap-4 py-2.5 border-b border-rule last:border-0">
              <span>
                <span className="block font-semibold text-[0.95rem]">{p.name}</span>
                {p.walk && <span className="block text-[0.82rem] text-slate mt-0.5">🚶 {p.walk}</span>}
              </span>
              <span className="flex flex-col items-end">
                {p.phones.map((n) => (
                  <a key={n} href={tel(n)} className="mono text-[0.95rem] text-volt-deep hover:underline whitespace-nowrap">
                    {fmtPhone(n)}
                  </a>
                ))}
              </span>
            </li>
          ))}
          {foodList.map((f) => (
            <li key={f.name} className="flex justify-between items-start gap-4 py-2.5 border-b border-rule last:border-0">
              <span className="font-semibold text-[0.95rem]">{f.name}</span>
              <a href={tel(f.phone)} className="mono text-[0.95rem] text-volt-deep hover:underline whitespace-nowrap">{fmtPhone(f.phone)}</a>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[0.78rem] text-slate">
          {foodList.length ? "Home-style meals near the institute. Call to check menu and timings." : "Call the PG directly to check rent and availability."}
        </p>
      </div>

      {/* Map */}
      <div className="card !p-0 overflow-hidden flex flex-col h-[360px] lg:h-auto lg:min-h-[510px]">
        <iframe
          title="Map showing the MasterVLSI institute in Udayanagar, Bangalore"
          src={site.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full flex-1 block"
        />
        <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-3 border-t border-rule text-[0.9rem] font-semibold text-volt-deep flex justify-between">
          Get directions <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
