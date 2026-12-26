import Link from "next/link";
import { courseByTitle, paths } from "@/lib/syllabus";

/** "Where are you today?" — a suggested course order for each career stage. */
export default function LearningPaths() {
  return (
    <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {paths.map((p, i) => (
        <li key={p.stage} className="flex flex-col rounded-2xl border border-edge bg-white p-4 text-[#1b2124]">
          <span className="text-[0.72rem] font-bold uppercase tracking-[0.05em] text-volt-deep">Stage {i + 1}</span>
          <h3 className="mt-1 text-[1.05rem] font-bold leading-snug">{p.stage}</h3>
          <p className="mt-1 text-[0.86rem] leading-snug text-[#5f6570]">{p.goal}</p>
          <ol className="mt-3 space-y-1.5 border-t border-edge pt-3">
            {p.courses.map((t, j) => {
              const c = courseByTitle(t);
              return (
                <li key={t} className="flex gap-2 text-[0.88rem] leading-snug">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#ecebff] text-[0.68rem] font-bold text-volt-deep">{j + 1}</span>
                  {c ? (
                    <Link href={`/courses/${c.slug}`} className="hover:text-volt-deep hover:underline underline-offset-2">{t}</Link>
                  ) : (
                    <span>{t}</span>
                  )}
                </li>
              );
            })}
          </ol>
        </li>
      ))}
    </ol>
  );
}
