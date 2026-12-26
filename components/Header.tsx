"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, site } from "@/lib/data";

function Ico({ d }: { d: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-volt shrink-0">
      <path d={d} />
    </svg>
  );
}

const icons = {
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
  chat: "M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 21l2.2-5.2A8.4 8.4 0 1 1 21 11.5z",
};

type MenuItem = { name: string; slug: string; count: number };

export default function Header({ courseMenu = [], courseCount = 0 }: { courseMenu?: MenuItem[]; courseCount?: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className="site-header sticky top-0 z-50 text-[#1b2124]">
      {/* Utility bar */}
      <div className="hidden lg:block bg-[#f5f4ff] border-b border-edge">
        <div className="wrap flex items-center justify-center h-10 text-[0.84rem] text-[#5f6570]">
          <ul className="flex items-center divide-x divide-edge-2">
            <li className="flex items-center gap-2 px-5"><Ico d={icons.pin} />Udayanagar, Bangalore</li>
            <li className="flex items-center gap-2 px-5"><Ico d={icons.clock} />{site.hours}</li>
            <li className="px-5">
              <a href={site.phoneHref} className="flex items-center gap-2 hover:text-volt transition-colors"><Ico d={icons.phone} />{site.phone}</a>
            </li>
            <li className="px-5">
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-volt transition-colors"><Ico d={icons.mail} />{site.email}</a>
            </li>
            <li className="px-5">
              <a href={site.community} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-volt transition-colors"><Ico d={icons.chat} />WhatsApp community ↗</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white/95 backdrop-blur-md border-b border-edge shadow-[0_4px_18px_rgba(10,26,58,0.05)]">
        <div className="wrap flex items-center justify-between h-[76px]">
          <Link href="/" aria-label="MasterVLSI home" onClick={() => setOpen(false)} className="shrink-0 mr-4">
            <Logo height={46} />
          </Link>

          <nav aria-label="Primary" className="hidden xl:flex items-center gap-6 whitespace-nowrap mx-4">
            {nav.map((item) => (
              <div key={item.href} className="group relative">
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                aria-haspopup={item.href === "/courses" && courseMenu.length ? "true" : undefined}
                className={`relative block py-7 text-[0.98rem] font-medium transition-colors hover:text-volt ${
                  isActive(item.href) ? "text-volt" : "text-[#1b2124]"
                }`}
              >
                <span>{item.href === "/" && (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="inline-block -mt-1 mr-1.5">
                    <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
                  </svg>
                )}
                {item.label}</span>
                {item.href === "/courses" && courseMenu.length > 0 && <span aria-hidden="true" className="ml-1 text-[0.7rem]">▾</span>}
                {isActive(item.href) && <span className="absolute left-0 right-0 bottom-0 h-[3px] rounded-t bg-volt" />}
              </Link>
              {item.href === "/courses" && courseMenu.length > 0 && (
                <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition absolute left-1/2 top-full -translate-x-1/2 w-[560px] pt-1 z-50">
                  <div className="rounded-2xl bg-white p-3 text-[#1b2124] shadow-[0_24px_60px_rgba(10,26,58,0.25)] border border-edge whitespace-normal">
                    <ul className="grid grid-cols-2 gap-0.5">
                      {courseMenu.map((c) => (
                        <li key={c.slug}>
                          <Link href={`/courses#${c.slug}`} className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[0.9rem] font-medium hover:bg-[#f5f4ff] hover:text-volt-deep">
                            {c.name}
                            <span className="text-[0.75rem] text-[#5f6570]">{c.count}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 flex items-center justify-between gap-2 border-t border-edge px-3 pt-2.5 pb-1 text-[0.88rem] font-semibold">
                      <Link href="/courses#all-courses" className="text-volt-deep hover:underline">All {courseCount} courses →</Link>
                      <a href="/media/MasterVLSI-Detailed-Syllabus.pdf" target="_blank" rel="noopener noreferrer" className="text-[#5f6570] hover:text-volt-deep">Syllabus PDF ↓</a>
                    </div>
                  </div>
                </div>
              )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/demo" className="btn-pill btn-gold hidden sm:inline-flex">
              Book a free demo
              <span className="pill-arrow" aria-hidden="true">→</span>
            </Link>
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
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="xl:hidden fixed inset-x-0 top-[77px] bottom-0 bg-white overflow-y-auto border-t border-edge">
          <nav aria-label="Mobile" className="wrap py-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between py-4 border-b border-edge font-semibold text-lg ${
                  isActive(item.href) ? "text-volt" : "text-[#1b2124]"
                }`}
              >
                <span>{item.href === "/" && (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="inline-block -mt-1 mr-1.5">
                    <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
                  </svg>
                )}
                {item.label}</span>
                <span className="text-volt">→</span>
              </Link>
            ))}
            <Link href="/demo" onClick={() => setOpen(false)} className="btn-pill btn-gold w-full mt-8">
              Book a free demo
              <span className="pill-arrow" aria-hidden="true">→</span>
            </Link>
            <a href={site.phoneHref} className="btn-pill btn-outline-light w-full mt-3">
              Call {site.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
