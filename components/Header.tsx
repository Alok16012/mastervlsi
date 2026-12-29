"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

// Same menu as the client's pages (site/*.html). Plain <a> links, because most of these
// pages are the client's static HTML, not Next.js routes.
const menu = [
  { href: "/", label: "Home" },
  { href: "/#hr", label: "What HRs ask" },
  { href: "/internship", label: "Internship" },
  { href: "/courses", label: "Courses" },
  { href: "/placements", label: "Placements" },
  { href: "/learning", label: "Videos" },
  { href: "/skill-test", label: "Skill test" },
];

// The client's "Quick links" bar, shown below the menu on every page.
const quick = [
  { href: "/for-colleges", label: "For colleges" },
  { href: "/corporate-training", label: "Corporate training" },
  { href: "/careers", label: "Jobs at MasterVLSI" },
  { href: "/register#stipend", label: "Internship with stipend" },
  { href: "/internship", label: "Free and paid internship" },
  { href: "/#regular-course", label: "Regular course" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-50 text-[#1b2124]">
      <div className="bg-white/95 backdrop-blur-md border-b border-edge shadow-[0_4px_18px_rgba(10,26,58,0.05)]">
        <div className="wrap flex items-center justify-between h-[72px]">
          <a href="/" aria-label="MasterVLSI home" className="shrink-0 mr-4">
            <Logo height={44} />
          </a>

          <nav aria-label="Main" className="hidden xl:flex items-center gap-5 whitespace-nowrap text-[0.95rem] font-medium">
            {menu.map((item) => (
              <a key={item.href} href={item.href} className="py-6 hover:text-volt transition-colors">
                {item.label}
              </a>
            ))}
            <a href="/register" className="rounded-full border-2 border-volt px-4 py-2 font-semibold text-volt-deep hover:bg-[#f5f4ff]">
              Register
            </a>
            <a href="/login" className="rounded-full bg-[#5b45dc] px-4 py-2 font-semibold text-white hover:bg-volt-deep">
              Student login
            </a>
          </nav>

          <button
            type="button"
            className="xl:hidden w-11 h-11 grid place-items-center rounded-lg border border-edge-2"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block w-5 h-3.5">
              <span className={`absolute left-0 right-0 h-0.5 bg-[#1b2124] transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 right-0 top-1.5 h-0.5 bg-[#1b2124] transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 right-0 h-0.5 bg-[#1b2124] transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
        <nav aria-label="Quick links" className="border-t border-edge">
          <ul className="wrap flex gap-x-6 overflow-x-auto whitespace-nowrap [scrollbar-width:none] text-[0.95rem] font-semibold">
            {quick.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="block py-2.5 hover:text-volt hover:underline">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {open && (
        <div id="mobile-nav" className="xl:hidden fixed inset-x-0 top-[73px] bottom-0 bg-white overflow-y-auto border-t border-edge">
          <nav aria-label="Mobile" className="wrap py-6">
            {menu.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 border-b border-edge font-semibold text-lg">
                {item.label}
                <span className="text-volt">→</span>
              </a>
            ))}
            <a href="/register" className="btn btn-ghost w-full mt-8">Register</a>
            <a href="/login" className="btn btn-primary w-full mt-3">Student login</a>
          </nav>
        </div>
      )}
    </header>
  );
}
