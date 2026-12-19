// Single source of truth for all site content.
// Content sourced from mastervlsi.com and the institute's official flyers.

export const site = {
  name: "MasterVLSI",
  tagline: "Leader in the Semiconductor Industry",
  url: "https://www.mastervlsi.com",
  year: 2026,
  phone: "+91 73384 29473",
  phoneHref: "tel:+917338429473",
  whatsapp: "917338429473",
  email: "hr@mastervlsi.com",
  hours: "9:30 AM – 6:30 PM, Monday to Saturday",
  addressLines: [
    "MasterVLSI Institute, 1st Floor,",
    "Opposite Vinayaka Temple, Udayanagar Main Road,",
    "Near Tin-Factory bus stop, Bangalore – 560016",
  ],
  mapUrl: "https://maps.app.goo.gl/SJTBMotHE7umPDfC6",
  mapEmbed:
    "https://www.google.com/maps?q=MasterVLSI%20Udayanagar%20Tin%20Factory%20Bangalore%20560016&output=embed",
  community: "https://chat.whatsapp.com/K5qG7bLUNyh9xKG0Nex52K",
  social: {
    YouTube: "https://www.youtube.com/@mastervlsi2526",
    LinkedIn: "https://www.linkedin.com/company/106502125/",
    Instagram: "https://www.instagram.com/mastervlsi/",
    Facebook: "https://www.facebook.com/Mastervlsi/",
    X: "https://x.com/MasterVlsi",
  },
};

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/placements", label: "Placements" },
  { href: "/campus", label: "Campus" },
  { href: "/corporate", label: "Corporate" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const heroStats = [
  { value: "12+", label: "Years of training" },
  { value: "5000+", label: "Engineers trained" },
  { value: "30–45", label: "Days to placement" },
  { value: "24/7", label: "Lab access" },
];

export const paths = [
  {
    kicker: "Career gap",
    title: "Recharge, don't restart",
    body: "A gap year doesn't end your engineering story. We rebuild your fundamentals, reframe your experience and get you in front of hiring managers within weeks.",
    points: ["Interview-ready in 5–6 months", "Experience-level framing", "Post-offer first-year support"],
  },
  {
    kicker: "Internship",
    title: "Real silicon, real projects",
    body: "Hands-on RTL and verification internship inside a live design house — actual projects, mentor reviews and a portfolio that gets shortlisted.",
    points: ["Live industry projects", "24/7 EDA lab access", "Internship completion certificate"],
  },
  {
    kicker: "Apprenticeship",
    title: "Earn while you upskill",
    body: "Apprenticeship-style training with paid project work after onboarding — income now, an offer-track pipeline later.",
    points: ["Paid project work", "Stipend while learning", "Convert-to-placement track"],
  },
  {
    kicker: "IIT / NIT / top colleges",
    title: "Degree gets the interview. We get the offer.",
    body: "Even top-college engineers need to recharge before they're silicon-ready. RTL and verification fluency in weeks, not years.",
    points: ["Fast-track cohorts", "Campus-to-corporate bridge", "Alumni across product companies"],
  },
];

export const flow = [
  { n: "01", name: "Spec", body: "Read a specification the way a design team does — features, interfaces, corner cases, a verification plan." },
  { n: "02", name: "RTL", body: "Write lint-clean Verilog and SystemVerilog that captures design intent with synthesis-aware discipline." },
  { n: "03", name: "Testbench", body: "Build self-checking testbenches: drivers, monitors, scoreboards and reference models." },
  { n: "04", name: "UVM", body: "Move to reusable UVM environments — agents, sequences, factory overrides, RAL." },
  { n: "05", name: "Coverage", body: "Close functional and code coverage with constrained-random stimulus and SVA." },
  { n: "06", name: "Protocols", body: "Verify the buses and links the industry hires for: AMBA, PCIe, USB, CXL, DDR, Ethernet, HDMI, DisplayPort." },
  { n: "07", name: "Regression", body: "Run regressions, triage failures and debug waveforms the way a DV team does every day." },
  { n: "08", name: "Portfolio", body: "Graduate with APB, AXI, I2C, SoC and GLS projects you can walk an interviewer through." },
];

export const advantages = [
  { title: "30–45 day placements", body: "An industry-aligned curriculum so tight that companies hire on a rolling basis from every cohort." },
  { title: "24/7 lab access", body: "Tool licences and servers running round the clock. Practice the moment inspiration strikes." },
  { title: "Post-placement support", body: "We mentor you through the first year on the job — promotions, switches, raises." },
  { title: "1-on-1 mentor reviews", body: "Senior engineers review your RTL and testbench like a real pull request: comments, changes, sign-off." },
  { title: "Weekly mock interviews", body: "We dissect every answer and every diagram until the real interview feels like a rehearsal." },
  { title: "Resume and LinkedIn audits", body: "Your projects framed the way hiring managers scan them, plus aptitude and placement preparation." },
  { title: "Easy and simple explanations", body: "Difficult topics made intuitive through visual breakdowns, step-by-step conceptual clarity, and practical analogies." },
  { title: "High coding exposure beside theory", body: "Heavy hands-on coding practice beside theoretical concepts. Write, test, and debug production-grade RTL and testbenches daily." },
  { title: "Real-time industry projects like AXI", body: "Build production-standard designs including AXI bus protocols, SoC interconnects, and real-world tape-out ready IP." },
];

export type Module = {
  n: number;
  title: string;
  phase: string;
  summary: string;
  topics: string[];
  groups?: { name: string; topics: string[] }[];
};

export const phases = ["Foundations", "Verification core", "Protocols", "Flows", "Industry ready"];

export const modules: Module[] = [
  {
    n: 1, phase: "Foundations", title: "Digital Design Fundamentals",
    summary: "The logic every chip is built from.",
    topics: ["Number Systems", "Boolean Algebra", "Logic Gates", "K-Map Simplification", "Combinational Circuits", "Sequential Circuits", "FSM Design", "Logic Families (DTL, TTL, CMOS, Noise Margin, Figure of Merit (FOM))"],
  },
  {
    n: 2, phase: "Foundations", title: "Verilog HDL",
    summary: "Digital hardware modeling, synthesizable RTL design, testbench development, simulation and debugging.",
    topics: ["Syntax & Data Types", "Modules & Ports", "Operators", "Gate-Level Modeling", "Dataflow Modeling", "Behavioral Modeling", "Blocking & Non-Blocking Assignments", "Tasks & Functions", "Parameters & Generate Blocks", "Combinational & Sequential RTL", "Testbench Development", "Simulation & Waveform Debugging"],
  },
  {
    n: 3, phase: "Verification core", title: "SystemVerilog",
    summary: "OOP, interfaces, IPC and SystemVerilog testbench development.",
    topics: ["Data Types & Arrays", "Structures & Unions", "Classes & Objects", "OOP Concepts", "Processes & Threads", "Interfaces & Modports", "Mailbox & IPC", "Testbench Development Using SV"],
  },
  {
    n: 4, phase: "Verification core", title: "Randomization, Coverage & Assertions",
    summary: "Constrained-random stimulus, coverage closure and assertion-based verification.",
    topics: ["Constraint Randomization", "Inline Constraints", "Implication Constraints", "Array Constraints", "Functional Coverage", "Code Coverage", "FSM Coverage", "Toggle Coverage", "Covergroups & Coverpoints", "Assertions & Properties", "SystemVerilog Assertions (SVA)"],
  },
  {
    n: 5, phase: "Verification core", title: "UVM Methodology",
    summary: "End-to-end UVM testbench architecture and reusable verification component development.",
    topics: ["UVM Architecture", "UVM Components", "UVM Phases", "Factory Mechanism", "TLM Communication", "Configuration Database", "Sequences & Virtual Sequences", "Virtual Sequencer", "Register Abstraction Layer (RAL)", "Frontdoor / Backdoor Access", "UVM Debugging", "UVC Development"],
  },
  {
    n: 6, phase: "Verification core", title: "Test Case Development & Regression",
    summary: "Industry-oriented test planning, test case development, regression execution and verification closure.",
    topics: ["Specification Analysis", "Test Plan Development", "Real-Time Test Case Development", "Directed Test Cases", "Constrained-Random Test Cases", "Corner Case Testing", "Positive & Negative Test Cases", "Error Injection Testing", "Sanity & Smoke Testing", "Test List Generation", "Regression Execution", "Regression Failure Analysis", "Seed-Based Debugging", "Coverage Closure", "Bug Reporting & Tracking"],
  },
  {
    n: 7, phase: "Verification core", title: "Scripting & Automation",
    summary: "Perl, Python and Shell for DV automation.",
    topics: [],
    groups: [
      { name: "Perl", topics: ["Arrays", "Hashes", "File Handling", "Report Generation"] },
      { name: "Python", topics: ["Automation Scripts", "Data Processing", "Report Generation"] },
      { name: "Shell", topics: ["Linux Commands", "Shell Programming", "Automation"] },
    ],
  },
  {
    n: 8, phase: "Verification core", title: "Hands-on Verification Lab",
    summary: "Build, run and debug complete testbenches on real protocols, the way a DV team works day to day.",
    topics: ["End-to-end testbench development", "DUT and testbench integration", "Simulation execution and log analysis", "Waveform analysis and debugging", "Identifying and resolving testbench/DUT issues", "Functional verification of real-world protocols (APB, AXI, I2C, etc.)", "Debugging failures and regression analysis"],
  },
  {
    n: 9, phase: "Protocols", title: "AMBA Protocols",
    summary: "The on-chip bus family: design and verification.",
    topics: ["APB", "AHB", "AXI", "ACE"],
  },
  {
    n: 10, phase: "Protocols", title: "High-Speed Protocols",
    summary: "The serial links modern SoCs ship with.",
    topics: ["PCI Express (Gen1–Gen7)", "USB", "CXL", "HDMI", "DisplayPort (DP)", "DDR", "Ethernet"],
  },
  {
    n: 11, phase: "Protocols", title: "PCIe — Detailed Coverage",
    summary: "From PCI evolution through enumeration, LTSSM, power management and Gen7.",
    topics: ["PCI / PCI-X Evolution", "PCIe Architecture", "Transaction Layer", "Data Link Layer", "Physical Layer", "TLP & DLLP", "Configuration Space", "Address Spaces", "Routing Methods", "Flow Control", "Virtual Channels", "QoS", "LTSSM", "Gen1 to Gen7 Features", "BDF Assignment & Enumeration", "Power Management (L0, L0s, L1, L1.1, L1.2, L2)"],
  },
  {
    n: 12, phase: "Protocols", title: "USB — Detailed Coverage",
    summary: "Architecture, enumeration and protocol analysis.",
    topics: ["USB Architecture", "Enumeration", "Device Classes", "USB 2.0", "USB 3.x", "Transaction Types", "Protocol Analysis", "Verification Testcases"],
  },
  {
    n: 13, phase: "Protocols", title: "CXL — Detailed Coverage",
    summary: "Cache-coherent interconnect, end to end.",
    topics: ["CXL.io", "CXL.cache", "CXL.mem", "Coherency Concepts", "Host–Device Communication", "Verification Methodology"],
  },
  {
    n: 14, phase: "Protocols", title: "HDMI & DisplayPort",
    summary: "Display interfaces and their testcases.",
    topics: [],
    groups: [
      { name: "HDMI", topics: ["Architecture Overview", "Pin Structure", "Verification Testcases"] },
      { name: "DisplayPort", topics: ["Architecture Overview", "Pin Structure", "Verification Testcases"] },
    ],
  },
  {
    n: 15, phase: "Protocols", title: "DDR — Detailed Coverage",
    summary: "From DDR fundamentals through controller, PHY, calibration and system-level concepts.",
    topics: ["DDR Fundamentals", "DDR Memory Architecture", "DDR Commands, Timing and Operations", "Memory Controller and PHY Overview", "Initialization, Bring-up and Calibration", "DDR PHY Interface (DFI)", "Reliability and Error Handling", "System Level Concepts of DDR"],
  },
  {
    n: 16, phase: "Protocols", title: "Ethernet — Detailed Coverage",
    summary: "From Ethernet evolution through MAC, PHY, and PoE.",
    topics: ["Ethernet Evolution", "IEEE 802.3 & 802.2", "Ethernet Architecture", "LLC & MAC Sublayers", "Frame Structure & FCS", "Physical Media & Cables", "Power over Ethernet (PoE)", "MAC Addressing & OUI", "VLAN & QinQ Tagging", "Flow Control & Pause Frames", "MII / RGMII Interfaces", "Encoding & Scrambling", "Auto-Negotiation & FLP", "Link Bring-Up & PCS Sync"],
  },
  {
    n: 17, phase: "Flows", title: "ASIC Flow",
    summary: "RTL to tapeout, the whole picture.",
    topics: ["RTL Design", "Functional Verification", "Synthesis Flow", "DFT Overview", "GLS", "Tapeout Overview"],
  },
  {
    n: 18, phase: "Flows", title: "Gate-Level Simulation (GLS)",
    summary: "Netlist simulation with and without timing.",
    topics: ["GLS without delay", "GLS with delay", "X-Propagation", "Hands-on experience"],
  },
  {
    n: 19, phase: "Flows", title: "IP Verification Flow",
    summary: "Plan, build, regress, close.",
    topics: ["Specs Reading & Testplan Writing", "Test Planning", "Environment Development", "TB Development (Verilog, SV & UVM)", "Testcase Development", "Directed, Random & Corner Testcases", "Regression Execution", "Coverage & Assertions", "Waveform Analysis, Backtracing & Debugging", "Coverage Closure"],
  },
  {
    n: 20, phase: "Flows", title: "SoC — Detailed Coverage",
    summary: "From SoC basics and clocking through ARM, cache, and verification.",
    topics: ["SoC Architecture & Basics", "Clocking, Reset & Power", "PLL, Fuses & Boot Pins", "ARM Interrupt Controllers", "Cache Memory Basics", "Basics of Embedded 'C'", "Assembly & Assemblers", "Startup Code & Linker Scripts", "Compilation & Linking Flow", "ELF, Hex & Disassembly", "SoC Verification", "Hardware-Software Interface"],
  },
  {
    n: 21, phase: "Protocols", title: "Low-Speed Protocols",
    summary: "The peripherals on every board.",
    topics: ["I2C", "GPIO", "JTAG", "UART", "SPI"],
  },
  {
    n: 22, phase: "Industry ready", title: "Tools & Industry Environment",
    summary: "The stack your future team already uses.",
    topics: ["Synopsys VCS", "Cadence Xcelium", "Siemens QuestaSim", "Git", "Bitbucket", "Confluence", "Linux Environment", "GVIM", "Makefile", "Meld", "Tkdiff", "Gvimdiff"],
  },
  {
    n: 23, phase: "Industry ready", title: "Industry Projects",
    summary: "Five industry projects built end to end.",
    topics: [
      "APB Verification Project — SV / UVM",
      "AXI Verification Project — SV / UVM",
      "I2C Verification Project — SV / UVM",
      "SoC Verification Project",
      "GLS (Gate-Level Simulation) Project",
    ],
  },
  {
    n: 24, phase: "Industry ready", title: "Additional Training",
    summary: "Everything between you and the offer letter.",
    topics: ["Resume Preparation", "Real Interviews", "Aptitude Training", "Debug Sessions", "Placement Preparation"],
  },
];

export const verificationLevels = ["IP", "Subsystem", "SoC", "RTL", "GLS", "Pattern Generation"];

export const protocolFamilies = [
  {
    family: "AMBA on-chip buses",
    items: [
      { name: "APB", line: "Low-power peripheral bus.", points: ["Read/write handshake", "Non-pipelined transfers", "Simple state machine"] },
      { name: "AHB", line: "High-performance system bus.", points: ["Pipelined burst transfers", "Multi-master arbitration", "Split and retry responses"] },
      { name: "AXI", line: "Five-channel high-throughput bus.", points: ["Independent read/write channels", "Out-of-order completion", "QoS and region signalling"] },
      { name: "ACE", line: "AXI Coherency Extensions for cache-coherent systems.", points: ["Snoop address, response and data channels", "Cache line states and coherency transactions", "Barrier and DVM transactions"] },
    ],
  },
  {
    family: "Low-speed peripherals",
    items: [
      { name: "UART", line: "Asynchronous serial link.", points: ["Baud-rate generation", "Framing, parity, stop bits", "FIFOs and interrupts"] },
      { name: "SPI", line: "Full-duplex four-wire link.", points: ["CPOL / CPHA modes", "Master–slave chip selects", "High-throughput short bursts"] },
      { name: "I²C", line: "Two-wire multi-drop bus.", points: ["7/10-bit addressing", "Clock stretching", "Multi-master arbitration"] },
      { name: "GPIO", line: "General-purpose I/O.", points: ["Direction control", "Edge/level interrupts", "Alt-function muxing"] },
      { name: "JTAG", line: "Test access and debug.", points: ["TAP controller FSM", "Boundary scan", "Debug port for CPUs"] },
    ],
  },
  {
    family: "High-speed links",
    items: [
      { name: "PCIe", line: "Serial expansion bus, Gen1–Gen7.", points: ["TLP / DLLP layers", "LTSSM state machine", "Virtual channels and QoS"] },
      { name: "USB", line: "USB 2.0 / 3.x.", points: ["Enumeration and descriptors", "Device classes", "Transaction types"] },
      { name: "CXL", line: "Cache-coherent accelerator link.", points: ["CXL.io / .cache / .mem", "Coherency semantics", "Host–device flows"] },
      { name: "HDMI", line: "Digital display interface.", points: ["Architecture overview", "Pin structure", "Verification testcases"] },
      { name: "DisplayPort", line: "Packetised display link.", points: ["Architecture overview", "Pin structure", "Verification testcases"] },
      { name: "DDR", line: "DDR3 / DDR4 / DDR5 memory.", points: ["Bank / row / column commands", "Training and calibration", "ECC and refresh"] },
      { name: "Ethernet", line: "1G / 10G / 25G+ networking MAC and PCS.", points: ["MAC frame format and CRC", "MII / GMII / XGMII interfaces", "Flow control and error handling"] },
    ],
  },
];

export const tools = [
  { name: "VCS", vendor: "Synopsys" },
  { name: "Xcelium", vendor: "Cadence" },
  { name: "QuestaSim", vendor: "Siemens" },
  { name: "Git", vendor: "Version control" },
  { name: "Bitbucket", vendor: "Code hosting" },
  { name: "Confluence", vendor: "Documentation" },
  { name: "Linux", vendor: "Environment" },
  { name: "GVIM", vendor: "Editor" },
  { name: "Makefile", vendor: "Build" },
  { name: "Meld", vendor: "Diff" },
  { name: "Tkdiff", vendor: "Diff" },
  { name: "Gvimdiff", vendor: "Diff" },
];

export const companies = [
  "Intel", "AMD", "NVIDIA", "Qualcomm", "Samsung", "Texas Instruments", "Micron", "Western Digital",
  "Google", "Microsoft", "Amazon", "Meta", "Cisco", "Bosch", "MediaTek", "Broadcom", "Renesas", "NXP",
  "STMicroelectronics", "Analog Devices", "Microchip", "Infineon", "ROHM", "ON Semi", "Silicon Labs",
  "Realtek", "Lattice", "Diodes Inc", "Synopsys", "Cadence", "Siemens EDA", "Xilinx (AMD)",
  "Arasan Chip Systems", "Wipro", "HCLTech", "L&T Technology", "Tata Elxsi", "Tech Mahindra",
  "LTIMindtree", "TCS", "Capgemini Engineering", "Mirafra", "eInfochips", "Tessolve",
  "Sankalp Semiconductor", "Sasken", "KPIT", "Cyient", "Quest Global", "UST", "Atos", "Sonata Software",
  "VVDN", "DRDO", "ISRO", "BEL", "CDAC", "SCL", "IIT Madras Research Park", "Mindgrove",
  "Saankhya Labs", "Signalchip", "Steradian", "Insemi", "Moschip", "Truechip", "Kalray", "Efinix",
];

export const companyGroups = [
  { name: "Product & fabless", list: ["Intel", "AMD", "NVIDIA", "Qualcomm", "Samsung", "Texas Instruments", "Micron", "Western Digital", "MediaTek", "Broadcom", "Renesas", "NXP", "STMicroelectronics", "Analog Devices", "Microchip", "Infineon", "ROHM", "ON Semi", "Silicon Labs", "Realtek", "Lattice", "Diodes Inc", "Xilinx (AMD)"] },
  { name: "Systems & hyperscale", list: ["Google", "Microsoft", "Amazon", "Meta", "Cisco", "Bosch"] },
  { name: "EDA & IP", list: ["Synopsys", "Cadence", "Siemens EDA", "Arasan Chip Systems", "Truechip"] },
  { name: "Design services", list: ["Wipro", "HCLTech", "L&T Technology", "Tata Elxsi", "Tech Mahindra", "LTIMindtree", "TCS", "Capgemini Engineering", "Mirafra", "eInfochips", "Tessolve", "Sankalp Semiconductor", "Sasken", "KPIT", "Cyient", "Quest Global", "UST", "Atos", "Sonata Software", "VVDN"] },
  { name: "R&D & government", list: ["DRDO", "ISRO", "BEL", "CDAC", "SCL", "IIT Madras Research Park"] },
  { name: "Startups", list: ["Mindgrove", "Saankhya Labs", "Signalchip", "Steradian", "Insemi", "Moschip", "Kalray", "Efinix"] },
];

export const records = [
  { label: "Highest package", name: "Basavaraj", detail: "₹70 LPA — settled in the UK.", figure: "₹70 LPA" },
  { label: "Earliest placement", name: "Yaswanth Verma", detail: "Placed at Google at ₹50 L, 21 days after joining MasterVLSI.", figure: "21 days" },
  { label: "Most offer letters", name: "Harsha Reddy", detail: "30 offers in total, across VLSI and non-VLSI positions.", figure: "30 offers" },
  { label: "Longest career gap", name: "Dr. Pradeep", detail: "Started at MasterVLSI at 41 — now employed at Microchip (via UST Global).", figure: "Age 41" },
];

// Placements shown on the Placements page carousel.
// Fill in for each student: year (batch, e.g. 2026), role (e.g. "Design Verification Engineer"),
// company (e.g. "Qualcomm") and photo
// (put the image in public/media/alumni/ and write "/media/alumni/<file>.jpg").
export type Alumnus = { name: string; lpa: number; place: string; quote: string; year?: number; role?: string; company?: string; photo?: string };

export const placementYears = [2027, 2026, 2025];

export const alumni: Alumnus[] = [
  { name: "Basavaraj", lpa: 70, place: "Currently in the UK", quote: "" },
  { name: "Anirban Bhuin", lpa: 70, place: "Birbhum, West Bengal", quote: "" },
  { name: "Tejas", lpa: 48, place: "Nagpur", quote: "Good to learn design verification." },
  { name: "Yaswanth Varma", lpa: 35, place: "Anantapur", quote: "" },
  { name: "Anusha", lpa: 24, place: "", quote: "" },
  { name: "Hemanth", lpa: 24, place: "Kolar", quote: "" },
  { name: "Mansi Chopra", lpa: 22, place: "", quote: "" },
  { name: "Sunil", lpa: 20, place: "Bangalore Urban", quote: "Best VLSI institute — worth it for the money paid." },
  { name: "Swapnil", lpa: 20, place: "Bhopal", quote: "" },
  { name: "Jeevan", lpa: 19, place: "Bangalore Urban", quote: "You're a true VLSI guru!" },
  { name: "Purva Sonkusare", lpa: 18, place: "Pune", quote: "Very good place to learn things faster and start working as soon as possible." },
  { name: "Amrita Yadav", lpa: 18, place: "Mirzapur", quote: "" },
  { name: "Apeksha", lpa: 17, place: "Tumkur", quote: "This institute makes us more knowledgeable." },
  { name: "Meghashree", lpa: 16, place: "", quote: "The courses gave a lot of good practical exposure, and I am really thankful for that." },
  { name: "M. Sai Venkatesh", lpa: 16, place: "", quote: "" },
  { name: "Hariprasad", lpa: 15, place: "Kollam", quote: "Learning from you is a privilege." },
  { name: "Benaka Prasad", lpa: 15, place: "Bangalore Urban", quote: "The way of teaching is awesome. Sir is always ready to clear your doubts anytime." },
  { name: "Sakkaiyappan", lpa: 15, place: "", quote: "" },
  { name: "Srikanth", lpa: 14, place: "Karimnagar", quote: "Thanking Nitesh Sir for having me as one of his students." },
  { name: "Sangamesh", lpa: 14, place: "", quote: "" },
  { name: "Namrata Gupta", lpa: 12, place: "Raipur", quote: "Best VLSI institute for learning." },
  { name: "Bharamu", lpa: 12, place: "Bangalore Urban", quote: "Grateful for your dedication to our learning." },
  { name: "Avinash", lpa: 12, place: "Bangalore Urban", quote: "Wonderful environment for teaching." },
  { name: "Ashwini", lpa: 12, place: "Nagpur", quote: "You're a VLSI wizard." },
];

export const journey = [
  { n: "01", title: "Train deep", body: "Six months of mentor-led modules — lab-first, not slide-first. You build muscle memory on real flows." },
  { n: "02", title: "Mock interviews", body: "Weekly 1-on-1s with mentors. We dissect every answer, every diagram." },
  { n: "03", title: "Direct referrals", body: "Our alumni network refers you straight to hiring managers — no portal lottery." },
  { n: "04", title: "Offer and onboarding", body: "Most students land an offer within 30–45 days. We then mentor you through the first year on the job." },
];

export const faqs = [
  { q: "I'm from a non-VLSI background. Can I still join?", a: "Yes. We start every cohort with a 3-week digital-electronics and Verilog ramp so anyone with a basic CS/ECE foundation can catch up before the main modules begin." },
  { q: "How long is the program?", a: "Six months of structured cohort, plus one year of validity for revisions, mock interviews and post-placement support." },
  { q: "Is the course live or recorded?", a: "Live, mentor-led and capped at small batches. Every session is also recorded so you can revisit any topic on your own timeline." },
  { q: "What does the placement process look like?", a: "Direct alumni referrals to hiring managers at partner companies. Most students close their first offer within 30–45 days of completing the core modules." },
  { q: "Is accommodation available near the institute?", a: "Yes. There are co-living, girls' and boys' PGs within 10 m to 200 m of the institute. The Campus page lists each one with a contact number." },
];

// ── Campus ───────────────────────────────────────────────
export const connectivity = {
  rail: [
    ["Krishnarajapuram", "450 m"],
    ["Bengaluru East", "1.2 km"],
    ["Banaswadi", "6 km"],
    ["Bengaluru Cantt", "9 km"],
    ["Whitefield", "11 km"],
    ["Hebbal", "13 km"],
    ["KSR Baiyyappanahalli", "13 km"],
    ["Yesvantpur Junction", "16 km"],
  ],
  metro: [
    ["Benniganahalli Metro Station", "500 m"],
    ["K.R. Puram Metro Station", "550 m"],
  ],
  bus: [
    ["Tin Factory Bus Stop", "100 m"],
    ["KR Puram Bus Stop", "120 m"],
    ["Baiyyappanahalli Bus Stop", "200 m"],
    ["Majestic Terminus", "15 km"],
  ],
};

export const neighbours = [
  { type: "Product", list: ["Google", "Texas Instruments", "Samsung R&D", "Qualcomm", "AMD", "Intel", "NVIDIA", "Broadcom", "Cisco", "ARM", "Infineon", "Analog Devices", "Micron", "Marvell", "NXP", "Renesas", "MediaTek", "Silicon Labs", "Microchip Technology", "Western Digital", "GlobalFoundries India", "Signalchip", "Saankhya Labs"] },
  { type: "EDA & equipment", list: ["Synopsys", "Cadence", "Siemens EDA", "Applied Materials", "Lam Research"] },
  { type: "Services", list: ["Wipro VLSI", "HCLTech", "Tata Elxsi", "L&T Technology Services", "Cyient", "eInfochips", "Sankalp Semiconductor", "Capgemini Engineering", "Tech Mahindra", "Quest Global", "Mphasis", "KPIT Technologies", "Motherson Technology", "Tessolve", "MosChip Technologies"] },
];

// walk: walking distance from the institute, e.g. "200 m · 3 min walk". Shown on the Campus page when filled in.
export type Pg = { name: string; phones: string[]; walk?: string };
export const pgs: { group: string; note: string; list: Pg[] }[] = [
  {
    group: "Co-living PG", note: "Mixed accommodation",
    list: [
      { name: "Samanvi Luxury PG", phones: ["8639344432", "6301973665"] },
      { name: "RR Co-living PG", phones: ["8639344432", "8639306604"] },
    ],
  },
  {
    group: "Girls PG", note: "Women-only accommodation",
    list: [
      { name: "Omkareshwari PG", phones: ["7780300482"] },
      { name: "Omkareshwari New PG", phones: ["7780300482"] },
      { name: "Sri Venkateshwara PG", phones: ["7975301798", "8892223826"] },
      { name: "SLNS Luxury PG", phones: ["7975650248"] },
    ],
  },
  {
    group: "Boys PG", note: "Men-only accommodation",
    list: [
      { name: "SLV PG", phones: ["9121330493", "7842330493"] },
      { name: "Pavan PG", phones: ["9491946114"] },
      { name: "SLV PG (second building)", phones: ["8880346633", "8904347600"] },
      { name: "Pavan New PG", phones: ["9491946114"] },
      { name: "SLN PG", phones: ["8310206930"] },
      { name: "New SV Deluxe PG", phones: ["9014709170", "7382146647"] },
    ],
  },
];

export const food = [
  { type: "Veg food", name: "Mala Home Food", phone: "6360530962" },
  { type: "Non-veg food", name: "Ajay", phone: "8861660068" },
];

export const officeContacts = [
  { name: "Sushil", phone: "7338429473", role: "Admissions and general enquiries" },
  { name: "Sharmila", phone: "8431520978", role: "Admissions and general enquiries" },
  { name: "Lipsa Madam", phone: "9019232425", role: "Payment, placement or other concerns, if unresolved by Sushil / Sharmila Madam" },
  { name: "Nitesh Sir", phone: "9844982345", role: "Only for technical discussions" },
];

// ── Corporate ────────────────────────────────────────────
export const services = [
  { title: "Design", line: "RTL · CDC · IP · SoC integration", body: "Lint-clean, synthesis-aware RTL and integration work delivered into your repository." },
  { title: "Verification", line: "UVM · Coverage · Assertions · GLS", body: "Reusable UVM environments, coverage closure, SVA and gate-level simulation with SDF back-annotation." },
  { title: "Specialty", line: "AMBA · High-speed protocols · Automation", body: "Protocol verification for AMBA, PCIe, USB and CXL, plus Perl / Python / Shell flow automation." },
];

export const engagement = [
  { title: "Scoped SOW", body: "A tight, milestone-based statement of work. Fixed-bid or time-and-materials." },
  { title: "NDA-friendly", body: "Air-gapped environments, audit trails and IP custody from day one." },
  { title: "PR-style delivery", body: "Reviewable commits, daily syncs and a demo every sprint." },
  { title: "Fast ramp", body: "Mentored teams kick off within two weeks of contract." },
];

// ── Resources ────────────────────────────────────────────
export const playlists = [
  { tag: "Career · Beginner", title: "Complete Roadmap to a VLSI Career", meta: "12 videos · 6 hrs", body: "A step-by-step plan from college to your first silicon offer letter.", href: "https://www.youtube.com/playlist?list=PLTEW9EvjltsOV7_m6FrIU8LEFWt24cSeh" },
  { tag: "Bootcamp · Intermediate", title: "MasterVLSI Internship Bootcamp", meta: "24 videos · 18 hrs", body: "Inside the live bootcamp — projects, sprints, mentor reviews.", href: "https://www.youtube.com/playlist?list=PLTEW9EvjltsOoVSsNCrXrqVBIrSaGrawC" },
  { tag: "Fundamentals", title: "Verilog Session — Demo Lecture", meta: "Demo lecture", body: "Sample lecture: syntax, modules and a simulation walkthrough.", href: "https://www.youtube.com/@mastervlsi2526" },
  { tag: "Fundamentals", title: "Digital Systems — Number Systems", meta: "Demo lecture", body: "Number systems, conversions and signed arithmetic.", href: "https://www.youtube.com/@mastervlsi2526" },
  { tag: "Advanced", title: "AXI Protocol — Demo Lectures", meta: "Demo lectures", body: "An AMBA AXI deep dive: channels, handshakes, bursts.", href: "https://www.youtube.com/@mastervlsi2526" },
  { tag: "Campus", title: "MasterVLSI Campus Tour", meta: "Walkthrough", body: "Walk through the labs and classrooms.", href: "https://www.youtube.com/@mastervlsi2526" },
];

export const glossary = [
  ["RTL", "Register Transfer Level", "Abstraction describing the flow of data between registers and the logic between them."],
  ["UVM", "Universal Verification Methodology", "SystemVerilog class library standardising reusable testbench architecture."],
  ["SVA", "SystemVerilog Assertions", "Temporal properties that check design behaviour in simulation and formal."],
  ["STA", "Static Timing Analysis", "Vector-less analysis of timing paths across PVT corners."],
  ["DFT", "Design for Test", "Adding scan, BIST and ATPG hooks so silicon can be tested post-fab."],
  ["GLS", "Gate-Level Simulation", "Simulating the synthesised netlist, with or without SDF timing."],
  ["CTS", "Clock Tree Synthesis", "Buffering and balancing clock distribution to minimise skew."],
  ["OCV", "On-Chip Variation", "Derates that account for systematic and random process variation."],
  ["UPF", "Unified Power Format", "Side-file describing power intent — domains, isolation, retention."],
  ["AMBA", "ARM AMBA", "The standard on-chip bus family — APB, AHB, AXI, ACE."],
  ["LTSSM", "Link Training and Status State Machine", "The PCIe state machine that brings a link up and manages its power states."],
  ["RAL", "Register Abstraction Layer", "UVM's model of a design's registers, with frontdoor and backdoor access."],
  ["GDSII", "Graphic Design System II", "The binary stream format for chip layout — the file that goes to the foundry."],
  ["ECO", "Engineering Change Order", "Post-route incremental fixes — metal or full ECO."],
  ["MBIST", "Memory BIST", "Built-in self-test logic that exercises on-chip memories."],
  ["PSS", "Portable Stimulus Standard", "Accellera spec for portable, intent-level test scenarios."],
];

// ── About ────────────────────────────────────────────────
export const pillars = [
  { title: "Our mission", body: "Make world-class VLSI education accessible, hands-on and outcome-driven — for every serious engineer, regardless of pedigree." },
  { title: "Our vision", body: "Become the global default for chip-design talent training by 2030, with alumni shipping silicon at every major semiconductor company." },
  { title: "Our values", body: "Honest mentorship. No shortcuts. Career-long support. We pick up the call after you've graduated, signed and shipped." },
];

export const method = [
  { title: "Live, capped batches", body: "Small batches, cameras on. Your mentor knows your name and your last bug." },
  { title: "Lab-first delivery", body: "We open the EDA tool before opening a slide. Theory follows the keystroke." },
  { title: "Graded weekly labs", body: "Every assignment is reviewed line by line. No 'completion' — only quality." },
  { title: "1-on-1 design reviews", body: "Senior engineers review your RTL and testbench like a real PR — comments, requested changes, sign-off." },
];

export const comparison = [
  ["Lab access", "24 / 7", "Scheduled slots only"],
  ["Tool licences", "Industry-grade EDA", "Open-source / FPGA boards"],
  ["Mock interviews", "Weekly, 1-on-1", "Group prep sessions"],
  ["Placement window", "30–45 days post completion", "Self-driven, weeks to months"],
  ["First year on the job", "Mentor support continues", "None"],
];
