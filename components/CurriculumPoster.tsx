import Logo from "./Logo";
import { modules, verificationLevels } from "@/lib/data";

// Curriculum poster, generated from lib/data.ts so it always matches the course content.
export default function CurriculumPoster({ compact = false }: { compact?: boolean }) {
  return (
    <div className="poster rounded-2xl overflow-hidden bg-white text-[#0a1a3a] border border-[#dfe3f7]">
      <div className="px-6 pt-7 pb-5 text-center bg-gradient-to-br from-[#f5f4ff] to-[#eef4ff]">
        <div className="flex justify-center"><Logo height={72} /></div>
      </div>
      <p className="bg-gold text-navy text-center font-extrabold tracking-[0.02em] uppercase px-4 py-2.5 text-[clamp(0.85rem,1.6vw,1.2rem)]">
        Complete VLSI Design &amp; Verification Training Program
      </p>

      <ol className={`grid gap-3 p-4 lg:p-5 bg-[#f8f9fd] text-[#0a1a3a] ${compact ? "grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        {modules.map((m) => (
          <li key={m.n} className="list-none rounded-xl bg-white border border-[#d6dcec] overflow-hidden break-inside-avoid">
            <div className="flex items-stretch bg-[#ecebff] text-[#2a1f8f]">
              <span className="grid place-items-center w-9 shrink-0 bg-gold text-navy font-extrabold text-[0.95rem]">{m.n}</span>
              <h3 className="px-3 py-2 font-bold uppercase leading-tight text-[0.8rem] tracking-[0.02em]">{m.title}</h3>
            </div>
            <div className="px-3.5 py-3">
              {m.groups?.length ? (
                m.groups.map((g) => (
                  <div key={g.name} className="mb-2 last:mb-0">
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-volt-deep bg-[#f1efff] rounded px-2 py-0.5 inline-block">{g.name}</p>
                    <Bullets items={g.topics} />
                  </div>
                ))
              ) : (
                <Bullets items={m.topics} />
              )}
            </div>
          </li>
        ))}
      </ol>

      <ul className="grid grid-cols-3 sm:grid-cols-6 gap-2 px-4 pb-5 lg:px-5 bg-[#f8f9fd]">
        {verificationLevels.map((l) => (
          <li key={l} className="rounded-lg bg-volt text-white text-center font-extrabold uppercase py-2 text-[0.85rem]">{l}</li>
        ))}
      </ul>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-1 space-y-1">
      {items.map((t) => (
        <li key={t} className="flex gap-2 text-[0.8rem] leading-snug text-[#1f2a44]">
          <span className="mt-[0.45em] w-1.5 h-1.5 rounded-full bg-gold-hot shrink-0" />
          {t}
        </li>
      ))}
    </ul>
  );
}
