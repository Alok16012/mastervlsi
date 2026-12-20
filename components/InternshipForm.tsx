"use client";

import { useId, useState } from "react";
import { site, waLink } from "@/lib/data";

const PHONE_PATTERN = "(\\+?91)? ?[6-9][0-9]{9}";
const TYPES = ["AICTE", "VTU", "MSME", "Other university"] as const;

type Applicant = {
  name: string;
  phone: string;
  university: string;
  type: string;
  from: string;
  to: string;
  ref: string;
  issued: Date;
};

const fmtDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
const parseDay = (v: string) => new Date(`${v}T00:00:00Z`);
const weeksBetween = (a: string, b: string) =>
  Math.max(1, Math.round((parseDay(b).getTime() - parseDay(a).getTime()) / (7 * 86400000)));

async function downloadOfferLetter(a: Applicant) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210;
  const M = 20;
  const navy: [number, number, number] = [10, 26, 58];
  const gold: [number, number, number] = [251, 191, 36];
  const ink: [number, number, number] = [27, 33, 36];

  // Letterhead
  doc.setFillColor(...navy);
  doc.rect(0, 0, W, 32, "F");
  doc.setFillColor(...gold);
  doc.rect(0, 32, W, 1.5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(255, 255, 255);
  doc.text("MASTER", M, 17);
  doc.setTextColor(...gold);
  doc.text("VLSI", M + doc.getTextWidth("MASTER"), 17);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(220, 226, 240);
  doc.text(site.tagline, M, 24);
  doc.setFontSize(8);
  const contact = [...site.addressLines, `${site.phone}  ·  ${site.email}  ·  ${site.url.replace("https://", "")}`];
  contact.forEach((line, i) => doc.text(line, W - M, 10 + i * 4.6, { align: "right" }));

  // Ref and date
  let y = 46;
  doc.setTextColor(...ink);
  doc.setFontSize(10);
  doc.text(`Ref: ${a.ref}`, M, y);
  doc.text(`Date: ${fmtDate(a.issued)}`, W - M, y, { align: "right" });

  y += 12;
  doc.text("To,", M, y);
  doc.setFont("helvetica", "bold");
  doc.text(a.name, M, (y += 5.5));
  doc.setFont("helvetica", "normal");
  doc.splitTextToSize(a.university, 120).forEach((l: string) => doc.text(l, M, (y += 5.5)));

  y += 11;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Internship Offer Letter", W / 2, y, { align: "center" });
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.6);
  doc.line(W / 2 - 25, y + 2, W / 2 + 25, y + 2);

  const para = (text: string, gap = 6) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(...ink);
    const lines = doc.splitTextToSize(text, W - 2 * M);
    y += gap;
    doc.text(lines, M, y, { lineHeightFactor: 1.45 });
    y += (lines.length - 1) * 10.5 * 0.3528 * 1.45;
  };

  const scheme =
    a.type === "Other university"
      ? "as part of your university's internship requirement"
      : `under the ${a.type} internship programme`;
  const weeks = weeksBetween(a.from, a.to);

  y += 6;
  para(`Dear ${a.name},`, 6);
  para(
    `We are pleased to offer you an internship in VLSI Design & Verification at ${site.name}, Bangalore, ${scheme}. ` +
      `Your internship will run from ${fmtDate(parseDay(a.from))} to ${fmtDate(parseDay(a.to))} (${weeks} week${weeks === 1 ? "" : "s"}).`,
    8,
  );

  // Details box
  y += 7;
  const rows: [string, string][] = [
    ["Intern name", a.name],
    ["University / College", a.university],
    ["Internship type", a.type],
    ["Domain", "VLSI Design & Verification"],
    ["Duration", `${fmtDate(parseDay(a.from))} to ${fmtDate(parseDay(a.to))}`],
    ["Location", `${site.name}, Udayanagar, Bangalore`],
  ];
  doc.setDrawColor(210, 214, 222);
  doc.setLineWidth(0.2);
  doc.setFontSize(9.5);
  const top = y;
  rows.forEach(([k, v], i) => {
    const lines: string[] = doc.splitTextToSize(v, W - 2 * M - 58);
    const h = 3.5 + lines.length * 4.6;
    if (i % 2 === 0) {
      doc.setFillColor(244, 246, 250);
      doc.rect(M, y, W - 2 * M, h, "F");
    }
    doc.setFont("helvetica", "bold");
    doc.text(k, M + 3, y + 5);
    doc.setFont("helvetica", "normal");
    doc.text(lines, M + 55, y + 5, { lineHeightFactor: 1.4 });
    y += h;
  });
  doc.rect(M, top, W - 2 * M, y - top);
  y += 4;

  para(
    "During the internship you will work on Verilog, SystemVerilog and verification projects under the guidance of our industry mentors, " +
      "with access to the MasterVLSI lab. Please follow the institute's working hours and code of conduct.",
    8,
  );
  para(
    "A certificate of completion will be issued on successful completion of the internship and submission of your project work.",
    9,
  );
  para("We wish you a rewarding learning experience with us.", 9);

  y += 14;
  doc.setFont("helvetica", "bold");
  doc.text(`For ${site.name}`, M, y);
  y += 16;
  doc.setDrawColor(...ink);
  doc.line(M, y, M + 50, y);
  doc.setFont("helvetica", "normal");
  doc.text("Authorised Signatory", M, y + 5);

  // Footer
  doc.setFillColor(...navy);
  doc.rect(0, 287, W, 10, "F");
  doc.setFontSize(7.5);
  doc.setTextColor(220, 226, 240);
  doc.text(
    `Issued online by ${site.name}. To verify this letter, email ${site.email} quoting Ref ${a.ref}.`,
    W / 2,
    293,
    { align: "center" },
  );

  const safe = a.name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "Intern";
  doc.save(`MasterVLSI-Internship-Offer-Letter-${safe}.pdf`);
}

export default function InternshipForm() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [applicant, setApplicant] = useState<Applicant | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const from = get("from");
    const to = get("to");
    if (parseDay(to) <= parseDay(from)) {
      setError("The 'To' date must be after the 'From' date.");
      return;
    }
    setError("");
    const issued = new Date();
    const a: Applicant = {
      name: get("name"),
      phone: get("phone"),
      university: get("university"),
      type: get("type"),
      from,
      to,
      issued,
      ref: `MV/INT/${issued.getFullYear()}/${String(Math.floor(1000 + Math.random() * 9000))}`,
    };
    setBusy(true);
    try {
      await downloadOfferLetter(a);
      setApplicant(a);
    } catch {
      setError("Could not create the letter. Please try again, or call us.");
    } finally {
      setBusy(false);
    }
  }

  const waText = (a: Applicant) =>
    [
      "Hi MasterVLSI, I have applied for an internship.",
      `Name: ${a.name}`,
      `Phone: ${a.phone}`,
      `University: ${a.university}`,
      `Internship type: ${a.type}`,
      `Duration: ${fmtDate(parseDay(a.from))} to ${fmtDate(parseDay(a.to))}`,
      `Offer letter ref: ${a.ref}`,
    ].join("\n");

  if (applicant) {
    return (
      <div className="rounded-2xl bg-white text-[#1b2124] p-5 md:p-6 grid gap-3" role="status">
        <p className="text-[1.05rem] font-bold">✓ Your offer letter has been downloaded.</p>
        <p className="text-[0.92rem] text-[#5f6570]">
          Ref <span className="font-semibold text-[#1b2124]">{applicant.ref}</span>. Check your downloads folder for the PDF.
          Send your details to us on WhatsApp so our team can confirm your joining date.
        </p>
        <div className="flex flex-wrap gap-2">
          <a href={waLink(waText(applicant))} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Send my details on WhatsApp →
          </a>
          <button type="button" className="btn btn-ghost" onClick={() => downloadOfferLetter(applicant)}>
            Download again
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setApplicant(null)}>
            New application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-white text-[#1b2124] p-4 md:p-5 grid grid-cols-[minmax(0,1fr)] gap-3 min-w-0">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 [&>*]:min-w-0 [&_input]:min-w-0 [&_input]:w-full">
        <div className="field">
          <label htmlFor={id("name")}>Full name</label>
          <input id={id("name")} name="name" required autoComplete="name" placeholder="As it should appear on the letter" />
        </div>
        <div className="field">
          <label htmlFor={id("phone")}>Phone number</label>
          <input
            id={id("phone")} name="phone" type="tel" required inputMode="tel" autoComplete="tel"
            placeholder="10-digit mobile number" pattern={PHONE_PATTERN}
            title="Enter a 10-digit Indian mobile number"
          />
        </div>
        <div className="field">
          <label htmlFor={id("university")}>University / college name</label>
          <input id={id("university")} name="university" required placeholder="e.g. VTU — RV College of Engineering" />
        </div>
        <div className="field">
          <label htmlFor={id("type")}>Internship type</label>
          <select id={id("type")} name="type" defaultValue="AICTE">
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor={id("from")}>Duration — from</label>
          <input id={id("from")} name="from" type="date" required />
        </div>
        <div className="field">
          <label htmlFor={id("to")}>Duration — to</label>
          <input id={id("to")} name="to" type="date" required />
        </div>
      </div>
      {error && <p className="text-[0.88rem] font-semibold text-red-600" role="alert">{error}</p>}
      <button type="submit" className="btn btn-primary w-full" disabled={busy}>
        {busy ? "Preparing your letter…" : "Apply & download offer letter →"}
      </button>
    </form>
  );
}
