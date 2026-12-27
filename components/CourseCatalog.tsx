"use client";

import Link from "next/link";
import TrackAnimation from "./TrackAnimation";
import { useEffect, useMemo, useState } from "react";
import { categories, courses } from "@/lib/syllabus";

const ALL = "all";

export default function CourseCatalog() {
  const [active, setActive] = useState(ALL);
  const [q, setQ] = useState("");

  // Allow deep links such as /courses#protocols from the menu.
  useEffect(() => {
    const pick = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (categories.some((c) => c.slug === h)) {
        setActive(h);
        document.getElementById("all-courses")?.scrollIntoView({ block: "start" });
      }
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return courses.filter((c) => {
      if (active !== ALL && categories.find((x) => x.slug === active)?.name !== c.category) return false;
      if (!term) return true;
      return (
        c.title.toLowerCase().includes(term) ||
        c.category.toLowerCase().includes(term) ||
        c.modules.some((m) => m.title.toLowerCase().includes(term) || m.topics.some((t) => t.toLowerCase().includes(term)))
      );
    });
  }, [active, q]);

  const choose = (slug: string) => {
    setActive(slug);
    history.replaceState(null, "", slug === ALL ? window.location.pathname : `#${slug}`);
  };

  const activeCat = categories.find((c) => c.slug === active);

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:justify-between">
        <div role="tablist" aria-label="Course categories" className="flex flex-wrap gap-1.5">
          <Chip on={active === ALL} onClick={() => choose(ALL)} label="All courses" count={courses.length} />
          {categories.map((c) => (
            <Chip key={c.slug} on={active === c.slug} onClick={() => choose(c.slug)} label={c.name} count={c.count} />
          ))}
        </div>
        <label className="relative shrink-0 lg:w-64">
          <span className="sr-only">Search courses and topics</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a topic, e.g. PCIe, UVM, STA"
            className="w-full rounded-full border border-edge-2 bg-white px-4 py-2 text-[0.9rem] text-[#1b2124] outline-none focus:border-volt"
          />
        </label>
      </div>

      {activeCat?.blurb && <p className="mt-4 text-[0.95rem] text-slate">{activeCat.blurb}</p>}

      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((c) => {
          const topics = c.modules.reduce((n, m) => n + m.topics.length, 0);
          return (
            <li key={c.slug}>
              <Link
                href={`/courses/${c.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-edge bg-white p-4 text-[#1b2124] transition hover:-translate-y-0.5 hover:border-volt hover:shadow-[0_10px_28px_rgba(90,75,218,0.12)]"
              >
                <TrackAnimation track={c.category} className="-mx-4 -mt-4 mb-3 rounded-t-2xl border-b border-edge" />
                <span className="flex items-center justify-between gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.04em] text-volt-deep">
                  {c.category}
                  {c.level && <span className="rounded-full bg-[#fff7e0] px-2 py-0.5 normal-case tracking-normal text-[#8a5a00]">{c.level}</span>}
                </span>
                <span className="mt-2 block text-[1.02rem] font-bold leading-snug">{c.title}</span>
                <span className="mt-1.5 block text-[0.84rem] leading-snug text-[#5f6570] line-clamp-2">
                  {c.modules.slice(0, 4).map((m) => m.title).join(" · ")}
                </span>
                <span className="mt-auto flex items-center justify-between pt-3 text-[0.8rem] text-[#5f6570]">
                  <span>{c.modules.length} modules · {topics} topics</span>
                  <span className="font-semibold text-volt-deep group-hover:translate-x-0.5 transition-transform">Syllabus →</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && (
        <p className="mt-6 text-slate">No course matches “{q}”. Try another word, or ask us on WhatsApp.</p>
      )}
    </div>
  );
}

function Chip({ on, onClick, label, count }: { on: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={on}
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-[0.84rem] font-semibold transition-colors ${on ? "border-volt bg-volt text-white" : "border-edge-2 bg-white text-[#1b2124] hover:border-volt"}`}
    >
      {label} <span className={on ? "text-white/75" : "text-[#5f6570]"}>{count}</span>
    </button>
  );
}
