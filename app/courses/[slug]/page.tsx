import type { Metadata } from "next";
import Link from "next/link";
import TrackAnimation from "@/components/TrackAnimation";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CtaBand } from "@/components/ui";
import { site, waLink } from "@/lib/data";
import { brochureHref, categories, courseBySlug, courses } from "@/lib/syllabus";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = courseBySlug(slug);
  if (!c) return {};
  return {
    title: `${c.title} — Course Syllabus`,
    description: `${c.intro} ${c.modules.length} modules: ${c.modules.map((m) => m.title).join(", ")}.`.slice(0, 300),
  };
}

export default function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="wrap py-16 text-slate">Loading syllabus…</div>}>
      <CourseContent params={params} />
    </Suspense>
  );
}

async function CourseContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = courseBySlug(slug);
  if (!c) notFound();

  const cat = categories.find((x) => x.name === c.category);
  const topics = c.modules.reduce((n, m) => n + m.topics.length, 0);
  const related = courses.filter((x) => x.category === c.category && x.slug !== c.slug);
  const facts = [
    [String(c.modules.length), "Modules"],
    [String(topics), "Topics"],
    [String(c.build.length), "Hands-on builds"],
    [String(c.interview.length + c.debug.length), "Interview & debug cases"],
  ];

  return (
    <>
      <section className="page-hero bg-[radial-gradient(80%_120%_at_10%_0%,#efedff_0%,#ffffff_55%)] border-b border-edge">
        <div className="wrap pt-7 pb-8 lg:pt-9 lg:pb-10 grid gap-8 lg:grid-cols-[1fr_330px] lg:items-start">
          <div>
            <nav aria-label="Breadcrumb" className="text-[0.82rem] text-slate">
              <Link href="/" className="hover:text-volt">Home</Link>
              <span className="mx-1.5">/</span>
              <Link href="/courses" className="hover:text-volt">Courses</Link>
              <span className="mx-1.5">/</span>
              <Link href={`/courses#${cat?.slug ?? ""}`} className="hover:text-volt">{c.category}</Link>
            </nav>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#ecebff] px-3 py-1 text-[0.75rem] font-bold uppercase tracking-[0.04em] text-volt-deep">{c.category}</span>
              {c.level && <span className="rounded-full bg-[#fff7e0] px-3 py-1 text-[0.75rem] font-bold text-[#8a5a00]">For: {c.level}</span>}
            </div>
            <h1 className="display t-hero mt-3">{c.title}</h1>
            <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-slate">{c.intro}</p>
            <dl className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-2xl">
              {facts.map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse rounded-xl border border-edge bg-white px-3 py-2.5">
                  <dt className="text-[0.75rem] text-slate">{l}</dt>
                  <dd className="display text-[1.4rem] leading-none text-volt-deep mb-1">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="rounded-2xl border border-[#dfe3f7] bg-gradient-to-br from-[#f5f4ff] to-[#eef4ff] text-[#1b2124] p-5 shadow-[0_12px_32px_rgba(90,75,218,0.08)] lg:sticky lg:top-28">
            <TrackAnimation track={c.category} className="mb-4 rounded-xl border border-[#dfe3f7]" />
            <p className="text-[0.75rem] font-bold uppercase tracking-[0.05em] text-volt">Join this course</p>
            <p className="mt-1.5 text-[1.05rem] font-bold leading-snug">{c.title}</p>
            <p className="mt-1 text-[0.85rem] text-[#5f6570]">Live classroom in Bangalore, taught by working industry mentors.</p>
            <div className="mt-4 grid gap-2">
              <Link href="/demo" className="btn-pill btn-gold justify-center">Book a free demo <span className="pill-arrow" aria-hidden="true">→</span></Link>
              <a
                href={waLink(`Hi MasterVLSI, I'd like details about the "${c.title}" course (batch dates and timings).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-edge-2 bg-white px-4 py-2.5 text-center text-[0.92rem] font-semibold hover:border-volt hover:text-volt-deep"
              >
                Ask on WhatsApp ↗
              </a>
              <a href={brochureHref} target="_blank" rel="noopener noreferrer" className="rounded-full border border-edge-2 bg-white px-4 py-2.5 text-center text-[0.92rem] font-semibold hover:border-volt hover:text-volt-deep">
                Download full syllabus (PDF)
              </a>
            </div>
            <p className="mt-4 text-[0.82rem] text-[#5f6570]">
              Or call <a href={site.phoneHref} className="font-semibold text-volt-deep">{site.phone}</a>
            </p>
          </aside>
        </div>
      </section>

      <section className="on-light section">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="eyebrow">Syllabus</p>
              <h2 className="display t-1 mt-2">What you will learn.</h2>
            </div>
          </div>
          <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {c.modules.map((m, i) => (
              <li key={m.title} className="rounded-2xl border border-edge bg-white p-4 text-[#1b2124]">
                <div className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#ecebff] text-[0.85rem] font-bold text-volt-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-bold leading-snug">{m.title}</h3>
                    {m.desc && <p className="text-[0.84rem] leading-snug text-[#5f6570] mt-0.5">{m.desc}</p>}
                  </div>
                </div>
                <ul className="mt-3 space-y-1 border-t border-edge pt-3">
                  {m.topics.map((t) => (
                    <li key={t} className="flex gap-2 text-[0.88rem] leading-snug">
                      <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-volt" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {(c.build.length > 0 || c.interview.length > 0 || c.debug.length > 0 || c.experience.length > 0) && (
        <section className="on-mist section">
          <div className="wrap grid gap-4 lg:grid-cols-2">
            {c.build.length > 0 && (
              <div className="rounded-2xl bg-white border border-edge p-5 text-[#1b2124]">
                <p className="eyebrow">Hands-on</p>
                <h2 className="display t-2 mt-2">What you will build</h2>
                <ul className="mt-3 space-y-2">
                  {c.build.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[0.95rem]">
                      <span className="text-volt font-bold" aria-hidden="true">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {c.interview.length > 0 && (
              <div className="rounded-2xl bg-white border border-edge p-5 text-[#1b2124]">
                <p className="eyebrow">Interview ready</p>
                <h2 className="display t-2 mt-2">Questions you will answer</h2>
                <ul className="mt-3 space-y-2">
                  {c.interview.map((q) => (
                    <li key={q} className="flex gap-2.5 text-[0.95rem]">
                      <span className="text-gold-hot font-bold" aria-hidden="true">?</span>
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {c.experience.length > 0 && (
              <div className="rounded-2xl bg-white border border-edge p-5 text-[#1b2124] lg:col-span-2">
                <p className="eyebrow">With experience</p>
                <ul className="mt-3 grid gap-2 md:grid-cols-2">
                  {c.experience.map((e) => {
                    const [when, ...rest] = e.split(":");
                    return (
                      <li key={e} className="rounded-xl bg-[#f5f4ff] px-4 py-3 text-[0.92rem]">
                        {rest.length ? (<><span className="font-bold text-volt-deep">{when}:</span>{rest.join(":")}</>) : e}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {c.debug.length > 0 && (
              <div className="rounded-2xl border border-[#dfe3f7] bg-gradient-to-br from-[#f5f4ff] to-[#eef4ff] text-[#1b2124] p-5 lg:col-span-2">
                <p className="text-[0.75rem] font-bold uppercase tracking-[0.05em] text-volt">Debug clinic</p>
                <h2 className="display t-2 mt-2">Real failures, found with a method.</h2>
                <dl className="mt-3 grid gap-3 md:grid-cols-2">
                  {c.debug.map((d) => (
                    <div key={d.symptom} className="rounded-xl border border-edge bg-white p-4">
                      <dt className="font-semibold">{d.symptom}</dt>
                      <dd className="mt-1 text-[0.9rem] text-[#5f6570] leading-snug">{d.fix}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="on-light section">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
              <h2 className="display t-2">More in {c.category}</h2>
              <Link href="/courses" className="arrow-link">All courses →</Link>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/courses/${r.slug}`} className="flex h-full flex-col rounded-2xl border border-edge bg-white p-4 text-[#1b2124] hover:border-volt">
                    <span className="font-bold leading-snug">{r.title}</span>
                    <span className="mt-auto pt-2 text-[0.8rem] text-volt-deep font-semibold">{r.modules.length} modules · Syllabus →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title={`Start ${c.title}.`} body="Book a free demo class. A counsellor will call or WhatsApp you with batch dates." />
    </>
  );
}
