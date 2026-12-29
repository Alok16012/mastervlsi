// Detailed course syllabus, taken from "MasterVLSI Detailed Syllabus.pdf".
// The course content lives in syllabus.json; edit it there.
import raw from "./syllabus.json";

export type Module = { title: string; desc: string; topics: string[] };
export type DebugCase = { symptom: string; fix: string };
export type Course = {
  slug: string;
  category: string;
  title: string;
  level: string | null;
  intro: string;
  modules: Module[];
  build: string[];
  interview: string[];
  debug: DebugCase[];
  /** "With experience" — what the course leads to at each experience level. */
  experience: string[];
};

type RawCourse = Omit<Course, "slug" | "experience"> & { page?: number; experience?: string[] };

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const courses: Course[] = (raw as RawCourse[]).map((c) => ({
  category: c.category,
  title: c.title,
  intro: c.intro,
  modules: c.modules,
  build: c.build,
  interview: c.interview,
  debug: c.debug,
  level: c.level || null,
  experience: c.experience ?? [],
  slug: slugify(c.title),
}));

export const courseBySlug = (slug: string) => courses.find((c) => c.slug === slug);

/** Course categories, in brochure order, with a one-line pitch each. */
export const categoryInfo: { name: string; blurb: string }[] = [
  { name: "Foundation", blurb: "Digital design, Linux and Verilog — the base every VLSI role builds on." },
  { name: "RTL design", blurb: "Turn a requirement into fast, clean, reusable hardware." },
  { name: "Design verification", blurb: "SystemVerilog, UVM and the full IP verification flow." },
  { name: "AI-driven DV", blurb: "Use AI and ML tools to run, triage and close verification faster." },
  { name: "Protocols", blurb: "AMBA, PCIe, CXL, UCIe, DDR, USB, Ethernet and more." },
  { name: "SoC, GLS and low power", blurb: "SoC verification, gate-level simulation, UPF and processors." },
  { name: "Formal and equivalence", blurb: "Prove a design correct instead of simulating it." },
  { name: "DFT and DFx", blurb: "Find a broken chip in seconds, and verify the logic that does it." },
  { name: "Physical design", blurb: "Synthesis, timing, floorplan to GDSII and sign-off." },
  { name: "Analog and layout", blurb: "Circuit design, analog layout, standard cell and memory layout." },
  { name: "Scripting", blurb: "Python, Perl, Shell, Tcl and Makefiles for chip teams." },
  { name: "For experienced engineers", blurb: "Senior-level debug, architecture and leadership." },
  { name: "Career and internship", blurb: "Interview preparation, resume and student internships." },
];

const known = new Set(categoryInfo.map((c) => c.name));
export const categories = [
  ...categoryInfo.filter((c) => courses.some((x) => x.category === c.name)),
  ...[...new Set(courses.map((c) => c.category))]
    .filter((n) => !known.has(n))
    .map((name) => ({ name, blurb: "" })),
].map((c) => ({ ...c, slug: slugify(c.name), count: courses.filter((x) => x.category === c.name).length }));

/** "Where are you today?" — suggested course order for each stage, from the brochure. */
export const paths: { stage: string; goal: string; courses: string[] }[] = [
  {
    stage: "Final-year student",
    goal: "Build one real project and find out which branch suits you.",
    courses: ["Internship for students", "Digital design", "Verilog HDL"],
  },
  {
    stage: "Fresher, or returning after a gap",
    goal: "Become ready for design verification roles, step by step.",
    courses: [
      "Digital design",
      "Verilog HDL",
      "SystemVerilog for verification",
      "UVM methodology",
      "IP verification flow with projects",
      "Interview preparation and resume",
    ],
  },
  {
    stage: "1 to 3 years",
    goal: "Move from a support or service role to a core VLSI role.",
    courses: [
      "Constraints, coverage and assertions",
      "AMBA AXI4, AXI-Lite and AXI-Stream",
      "SoC verification",
      "Gate-level simulation",
      "AI-driven design verification",
    ],
  },
  {
    stage: "3 to 10 years",
    goal: "Prepare for senior rounds, where they test how you think.",
    courses: [
      "DV debug masterclass",
      "Advanced UVM and register model",
      "PCI Express Gen1 to Gen6",
      "AMBA CHI",
      "AI agents and LLM tools for DV",
      "Verification architecture and leadership",
    ],
  },
];

/** Find a course by its brochure title (case-insensitive). */
export const courseByTitle = (title: string) =>
  courses.find((c) => c.title.toLowerCase() === title.toLowerCase());

/** The client's detailed syllabus PDF (site/syllabus/) for a course's track. The common brochure is not linked any more. */
export function syllabusHref(category: string): string {
  const file: Record<string, string> = {
    "Physical design": "physical-design",
    "DFT and DFx": "dft",
    "Analog and layout": "analog-design-and-layout",
  };
  return `/syllabus/mastervlsi-${file[category] ?? "design-and-verification"}-detailed.pdf`;
}
