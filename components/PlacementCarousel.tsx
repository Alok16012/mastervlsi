"use client";

import { useState } from "react";
import { alumni, placementYears, type Alumnus } from "@/lib/data";

const PER_PAGE = 4;

const initials = (n: string) =>
  n.replace(/\./g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export default function PlacementCarousel({ wide = false }: { wide?: boolean }) {
  const [year, setYear] = useState<number | "all">("all");
  const [page, setPage] = useState(0);

  const list = year === "all" ? alumni : alumni.filter((a) => a.year === year);
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const shown = list.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  const pick = (y: number | "all") => {
    setYear(y);
    setPage(0);
  };

  return (
    <div className={`${wide ? "" : "mt-12 "}rounded-2xl border border-edge bg-white p-5 lg:p-6 shadow-[0_6px_20px_rgba(27,33,36,0.05)]`}>
      <h3 className="display t-2">Our Placed Alumni</h3>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <label className="relative">
          <span className="sr-only">Placement year</span>
          <select
            value={year}
            onChange={(e) => pick(e.target.value === "all" ? "all" : Number(e.target.value))}
            className="appearance-none rounded-lg border border-edge-2 bg-white pl-3 pr-8 py-2 text-[0.9rem] font-semibold cursor-pointer"
          >
            <option value="all">Year: All</option>
            {placementYears.map((y) => (
              <option key={y} value={y}>Year: {y}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[0.7rem]" aria-hidden="true">▼</span>
        </label>

        <div role="group" aria-label="Filter placements by year" className="flex flex-wrap gap-1.5">
          {(["all", ...placementYears] as const).map((y) => {
            const on = year === y;
            return (
              <button
                key={y}
                type="button"
                aria-pressed={on}
                onClick={() => pick(y)}
                className={`px-3 py-1.5 rounded-md text-[0.88rem] font-medium border transition-colors ${on ? "bg-[#ecebff] text-volt-deep border-volt" : "bg-white text-slate border-transparent hover:text-volt"}`}
              >
                {y === "all" ? "All" : y}
              </button>
            );
          })}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage((p) => (p - 1 + pages) % pages)}
            disabled={pages < 2}
            aria-label="Previous placements"
            className="w-10 h-10 grid place-items-center rounded-full bg-[#ecebff] text-volt hover:bg-[#ddd9ff] disabled:opacity-40 transition-colors"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setPage((p) => (p + 1) % pages)}
            disabled={pages < 2}
            aria-label="Next placements"
            className="w-10 h-10 grid place-items-center rounded-full bg-volt text-white hover:bg-volt-deep disabled:opacity-40 transition-colors"
          >
            ›
          </button>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="mt-5 rounded-xl border border-dashed border-edge-2 px-6 py-10 text-center text-slate">
          No placements added for {year} yet.
        </p>
      ) : (
        <>
          <ul className={`mt-5 grid gap-4 sm:grid-cols-2 ${wide ? "lg:grid-cols-4" : ""}`} aria-live="polite">
            {shown.map((a) => (
              <Card key={a.name} a={a} />
            ))}
          </ul>
          <p className="mt-4 text-[0.85rem] text-slate text-right">
            Showing {page * PER_PAGE + 1}–{page * PER_PAGE + shown.length} of {list.length} placements
          </p>
        </>
      )}
    </div>
  );
}

function Card({ a }: { a: Alumnus }) {
  return (
    <li className="rounded-xl border border-edge bg-white p-4 flex flex-col gap-3 hover:border-[#c9c3f5] hover:shadow-[0_8px_22px_rgba(27,33,36,0.07)] transition-all">
      <div className="flex items-center gap-3">
        {a.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.photo} alt={`Photo of ${a.name}`} loading="lazy" className="w-14 h-14 rounded-full object-cover shrink-0" />
        ) : (
          <span className="grid place-items-center w-14 h-14 rounded-full bg-volt text-white text-lg font-bold shrink-0" aria-hidden="true">{initials(a.name)}</span>
        )}
        <div className="min-w-0">
          <p className="font-bold leading-tight">{a.name}</p>
          <p className="text-[0.85rem] text-slate leading-snug">{a.role || a.place || "MasterVLSI alumnus"}</p>
        </div>
      </div>
      {a.company && <p className="font-semibold text-[0.95rem]">{a.company}</p>}
      <div className="mt-auto flex items-center justify-between gap-2 text-[0.82rem] text-slate">
        <span>
          Package: <strong className="text-[#1b2124]">{a.lpa} LPA</strong>
          {a.year ? <> | Batch: {a.year}</> : null}
        </span>
        <span className="rounded-md bg-[#dcfce7] text-[#15803d] font-semibold px-2 py-0.5">Placed</span>
      </div>
    </li>
  );
}
