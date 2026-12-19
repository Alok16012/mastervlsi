"use client";

import { useState } from "react";
import { companyGroups } from "@/lib/data";

export default function CompanyTabs() {
  const [active, setActive] = useState(companyGroups[0]?.name ?? "");
  const group = companyGroups.find((g) => g.name === active) ?? companyGroups[0];
  const total = companyGroups.reduce((n, g) => n + g.list.length, 0);

  return (
    <div>
      <div role="tablist" aria-label="Hiring company groups" className="flex flex-wrap gap-2">
        {companyGroups.map((g) => {
          const on = g.name === active;
          return (
            <button
              key={g.name}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(g.name)}
              className={`px-3.5 py-1.5 rounded-full text-[0.88rem] font-semibold border transition-colors ${on ? "bg-volt text-white border-volt" : "bg-white text-[#1b2124] border-edge-2 hover:border-volt"}`}
            >
              {g.name} <span className={on ? "text-white/75" : "text-[#5f6570]"}>{g.list.length}</span>
            </button>
          );
        })}
      </div>
      <ul role="tabpanel" aria-label={group?.name} className="mt-4 flex flex-wrap gap-1.5 min-h-[120px] content-start">
        {group?.list.map((c) => (
          <li key={c} className="px-2.5 py-1 rounded-full bg-white border border-edge text-[0.85rem] text-[#3d3d3d]">{c}</li>
        ))}
      </ul>
      <p className="mt-3 text-[0.82rem] text-[#5f6570]">{total} companies across {companyGroups.length} groups.</p>
    </div>
  );
}
