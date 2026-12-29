/* eslint-disable @next/next/no-html-link-for-pages -- /courses is the client's static page (site/courses.html), not a Next route */
import type { Metadata } from "next";
import CurriculumPoster from "@/components/CurriculumPoster";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Curriculum Poster — Complete VLSI Design & Verification Training Program",
  description: "The complete MasterVLSI curriculum on one sheet: every module and topic, from digital design fundamentals to SoC, DDR, Ethernet and industry projects.",
};

export default function CurriculumPage() {
  return (
    <section className="on-mist section">
      <div className="wrap">
        <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">Curriculum</p>
            <h1 className="display t-1 mt-3">The whole syllabus on one sheet.</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <PrintButton className="btn btn-primary">Download / print as PDF</PrintButton>
            <a href="/courses" className="btn btn-ghost">Back to courses</a>
          </div>
        </div>
        <CurriculumPoster />
      </div>
    </section>
  );
}
