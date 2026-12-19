"use client";

import { useState } from "react";
import { protocolFamilies } from "@/lib/data";

export default function ProtocolTabs() {
  const [active, setActive] = useState(protocolFamilies[protocolFamilies.length - 1]?.family ?? "");
  const fam = protocolFamilies.find((f) => f.family === active) ?? protocolFamilies[0];

  return (
    <div>
      <div role="tablist" aria-label="Protocol families" className="flex flex-wrap gap-2 mb-5">
        {protocolFamilies.map((f) => {
          const on = f.family === active;
          return (
            <button
              key={f.family}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(f.family)}
              className={`px-4 py-2 rounded-full text-[0.92rem] font-semibold border transition-colors ${on ? "bg-volt text-white border-volt" : "bg-white text-[#1b2124] border-edge-2 hover:border-volt"}`}
            >
              {f.family} <span className={on ? "text-white/75" : "text-[#5f6570]"}>{f.items.length}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" aria-label={fam?.family} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {fam?.items.map((p) => (
          <article key={p.name} className="card !p-4">
            <h3 className="display text-2xl">{p.name}</h3>
            <p className="text-slate text-[0.88rem] mt-0.5">{p.line}</p>
            <ul className="mt-3 pt-3 border-t border-rule space-y-1">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-2 text-[0.85rem] leading-snug">
                  <span className="mt-[0.5em] w-1.5 h-1.5 rounded-full bg-volt shrink-0" />
                  {pt}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
