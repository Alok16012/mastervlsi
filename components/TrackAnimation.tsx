import type { CSSProperties, ReactNode } from "react";

// Small looping SVG animations, one per course track. Pure CSS (see .ta-* in globals.css),
// no video files, and they stop for visitors who prefer reduced motion.

const C = {
  bg: "#f6f5ff",
  line: "#d9d5fb",
  volt: "#5a4bda",
  deep: "#4f2fe0",
  gold: "#f5b301",
  ink: "#0a1a3a",
  dim: "#6b7280",
  green: "#12b76a",
  red: "#ef4444",
  white: "#ffffff",
};

const v = (o: Record<string, string | number>) => o as CSSProperties;
const d = (s: number) => ({ animationDelay: `${s}s` });

function Box({ x, y, w, h, label, fill = C.white, stroke = C.volt, text = C.ink, size = 11 }: { x: number; y: number; w: number; h: number; label?: string; fill?: string; stroke?: string; text?: string; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={7} fill={fill} stroke={stroke} strokeWidth={1.5} />
      {label && (
        <text x={x + w / 2} y={y + h / 2 + size * 0.36} textAnchor="middle" fontSize={size} fontWeight={700} fill={text}>
          {label}
        </text>
      )}
    </g>
  );
}

function Foundation() {
  return (
    <>
      <text x={20} y={58} fontSize={12} fontWeight={700} fill={C.ink}>A</text>
      <text x={20} y={118} fontSize={12} fontWeight={700} fill={C.ink}>B</text>
      <path d="M34 54 H120 M34 114 H120" stroke={C.line} strokeWidth={4} fill="none" />
      <path className="ta-flow" d="M34 54 H120 M34 114 H120" stroke={C.volt} strokeWidth={4} fill="none" />
      <path d="M120 34 H160 A50 50 0 0 1 160 134 H120 Z" fill={C.white} stroke={C.volt} strokeWidth={2} />
      <text x={150} y={89} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.deep}>AND</text>
      <path d="M210 84 H262" stroke={C.line} strokeWidth={4} />
      <path className="ta-flow" d="M210 84 H262" stroke={C.gold} strokeWidth={4} style={d(0.4)} />
      <circle className="ta-blink" cx={280} cy={84} r={14} fill={C.gold} />
      <text x={280} y={120} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>Y</text>
      {["0 0 → 0", "0 1 → 0", "1 0 → 0", "1 1 → 1"].map((t, i) => (
        <text key={t} className="ta-step4" style={d(i * 0.75)} x={160} y={164} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.deep}>{t}</text>
      ))}
    </>
  );
}

function Rtl() {
  const wave = "M0 40 H20 V20 H40 V40 H60 V20 H80 V40 H100 V20 H120 V40 H140 V20 H160 V40 H180 V20 H200 V40 H220 V20 H240 V40 H260 V20 H280 V40 H300 V20 H320 V40 H340 V20 H360 V40 H380 V20 H400 V40 H420 V20 H440 V40 H460 V20 H480 V40 H500 V20 H520 V40 H540 V20 H560 V40 H580 V20 H600 V40 H620 V20 H640 V40";
  return (
    <>
      <text x={14} y={34} fontSize={10} fontWeight={700} fill={C.dim}>CLK</text>
      <svg x={44} y={6} width={262} height={46} viewBox="0 0 262 46">
        <path className="ta-scroll" style={v({ "--dx": "-40px", animationDuration: "1s" })} d={wave} stroke={C.volt} strokeWidth={2} fill="none" />
      </svg>
      {[30, 130, 230].map((x, i) => (
        <g key={x}>
          <Box x={x} y={78} w={60} h={56} label={`FF${i + 1}`} />
          <path d={`M${x} 124 l8 -6 l-8 -6`} stroke={C.volt} fill="none" strokeWidth={1.5} />
        </g>
      ))}
      <path d="M90 106 H130 M190 106 H230" stroke={C.line} strokeWidth={3} />
      <circle className="ta-hop" cx={60} cy={106} r={9} fill={C.gold} />
      <text x={160} y={162} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.deep}>data moves one stage every clock edge</text>
    </>
  );
}

function Dv() {
  return (
    <>
      <Box x={10} y={30} w={70} h={34} label="Sequencer" size={10} />
      <Box x={10} y={100} w={70} h={34} label="Driver" size={10} />
      <Box x={125} y={58} w={70} h={50} label="DUT" fill={C.volt} text={C.white} size={13} />
      <Box x={240} y={30} w={70} h={34} label="Monitor" size={10} />
      <Box x={240} y={100} w={70} h={34} label="Scoreboard" size={10} />
      <path d="M45 64 V100 M80 117 H125 M195 83 H218 V47 H240 M275 64 V100" stroke={C.line} strokeWidth={3} fill="none" />
      <rect className="ta-packet" x={-8} y={-5} width={16} height={10} rx={3} fill={C.gold} />
      <rect className="ta-packet" style={d(1.5)} x={-8} y={-5} width={16} height={10} rx={3} fill={C.volt} />
      <g className="ta-pop" style={d(2.4)}>
        <circle cx={292} cy={152} r={11} fill={C.green} />
        <path d="M286 152 l4 4 l8 -8" stroke={C.white} strokeWidth={2.5} fill="none" />
      </g>
      <text x={200} y={157} textAnchor="end" fontSize={11} fontWeight={700} fill={C.deep}>UVM testbench · PASS</text>
    </>
  );
}

function AiDv() {
  const bars = [38, 56, 70, 84, 96, 104, 112];
  return (
    <>
      <path d="M24 150 H200 M24 30 V150" stroke={C.line} strokeWidth={2} />
      {bars.map((h, i) => (
        <rect key={i} className="ta-grow" style={d(i * 0.18)} x={34 + i * 23} y={150 - h} width={15} height={h} rx={3} fill={i > 4 ? C.volt : "#b7affa"} />
      ))}
      <text x={112} y={24} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.deep}>Coverage per regression</text>
      {[
        [240, 50], [290, 40], [250, 100], [300, 95], [270, 145],
      ].map(([x, y], i) => (
        <circle key={i} className="ta-blink" style={d(i * 0.3)} cx={x} cy={y} r={9} fill={i === 4 ? C.gold : C.volt} />
      ))}
      <path d="M240 50 L250 100 L270 145 M290 40 L300 95 L270 145 M240 50 L300 95 M290 40 L250 100" stroke={C.line} strokeWidth={2} fill="none" />
      <text x={270} y={172} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.dim}>ML triage</text>
    </>
  );
}

function Protocols() {
  const lanes = ["CLK", "VALID", "READY", "DATA"];
  return (
    <>
      {lanes.map((l, i) => (
        <text key={l} x={12} y={40 + i * 34} fontSize={10} fontWeight={700} fill={C.dim}>{l}</text>
      ))}
      <path d="M60 44 H72 V28 H92 V44 H112 V28 H132 V44 H152 V28 H172 V44 H192 V28 H212 V44 H232 V28 H252 V44 H272 V28 H292 V44 H306" stroke={C.volt} strokeWidth={2} fill="none" />
      <path d="M60 78 H92 V62 H212 V78 H306" stroke={C.volt} strokeWidth={2} fill="none" />
      <path d="M60 112 H152 V96 H212 V112 H306" stroke={C.volt} strokeWidth={2} fill="none" />
      <path d="M60 138 H92 L98 130 H206 L212 138 H306 M92 138 L98 146 H206 L212 138" stroke={C.volt} strokeWidth={2} fill="none" />
      <text x={152} y={142} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.ink}>D0 · D1 · D2</text>
      <rect className="ta-blink" x={152} y={20} width={60} height={134} rx={6} fill={C.gold} fillOpacity={0.22} />
      <text x={182} y={170} textAnchor="middle" fontSize={10} fontWeight={800} fill={C.deep}>handshake</text>
      <line className="ta-sweep" x1={60} y1={18} x2={60} y2={156} stroke={C.red} strokeWidth={1.5} strokeDasharray="4 3" />
    </>
  );
}

function Soc() {
  return (
    <>
      <path d="M20 92 H300" stroke={C.line} strokeWidth={8} strokeLinecap="round" />
      <text x={160} y={112} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.dim}>AXI interconnect</text>
      <Box x={20} y={24} w={64} h={40} label="CPU" fill={C.volt} text={C.white} />
      <Box x={128} y={24} w={64} h={40} label="DDR" />
      <Box x={236} y={24} w={64} h={40} label="PCIe" />
      <g className="ta-dim">
        <Box x={74} y={126} w={64} h={40} label="USB" />
        <text x={106} y={178} textAnchor="middle" fontSize={9} fontWeight={700} fill={C.dim}>power domain</text>
      </g>
      <Box x={182} y={126} w={64} h={40} label="ETH" />
      <path d="M52 64 V88 M160 64 V88 M268 64 V88 M106 96 V126 M214 96 V126" stroke={C.line} strokeWidth={3} />
      <circle className="ta-bus" cx={0} cy={92} r={6} fill={C.gold} />
      <circle className="ta-bus-back" cx={0} cy={92} r={6} fill={C.volt} />
    </>
  );
}

function Formal() {
  const nodes: [number, number][] = [[160, 34], [100, 82], [220, 82], [70, 130], [130, 130], [190, 130], [250, 130]];
  return (
    <>
      <text x={160} y={18} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.deep}>assert property (req |-&gt; ##[1:3] ack)</text>
      <path d="M160 34 L100 82 L70 130 M100 82 L130 130 M160 34 L220 82 L190 130 M220 82 L250 130" stroke={C.line} strokeWidth={2.5} fill="none" />
      {nodes.map(([x, y], i) => (
        <circle key={i} className="ta-light" style={d(i * 0.35)} cx={x} cy={y} r={11} fill={C.white} stroke={C.volt} strokeWidth={2} />
      ))}
      <g className="ta-pop" style={d(2.6)}>
        <rect x={110} y={150} width={100} height={22} rx={11} fill={C.green} />
        <text x={160} y={165} textAnchor="middle" fontSize={11} fontWeight={800} fill={C.white}>PROVEN ✓</text>
      </g>
    </>
  );
}

function Dft() {
  const cells: [number, number][] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) cells.push([r % 2 ? 252 - c * 56 : 28 + c * 56, 28 + r * 50]);
  return (
    <>
      <path d="M10 41 H280 V91 H40 V141 H300" stroke={C.line} strokeWidth={3} fill="none" />
      <path className="ta-flow" d="M10 41 H280 V91 H40 V141 H300" stroke={C.volt} strokeWidth={3} fill="none" />
      {cells.map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width={40} height={26} rx={5} fill={C.white} stroke={C.volt} strokeWidth={1.5} />
          <text className="ta-light-text" style={d(i * 0.2)} x={x + 20} y={y + 17} textAnchor="middle" fontSize={11} fontWeight={800} fill={C.deep}>{i % 3 ? "1" : "0"}</text>
        </g>
      ))}
      <text x={10} y={30} fontSize={9} fontWeight={700} fill={C.dim}>scan in</text>
      <text x={300} y={168} textAnchor="end" fontSize={9} fontWeight={700} fill={C.dim}>scan out</text>
    </>
  );
}

function Pd() {
  const cells: [number, number, number][] = [[40, 36, 34], [86, 36, 22], [120, 36, 40], [172, 36, 28], [212, 36, 46], [40, 74, 46], [98, 74, 30], [140, 74, 36], [188, 74, 24], [224, 74, 34], [40, 112, 28], [80, 112, 40], [132, 112, 26], [170, 112, 44], [226, 112, 32]];
  return (
    <>
      <rect x={24} y={20} width={272} height={140} rx={8} fill={C.white} stroke={C.ink} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M24 ${34 + i * 38} H296`} stroke="#eceafd" strokeWidth={1} />
      ))}
      {cells.map(([x, y, w], i) => (
        <rect key={i} className="ta-place" style={d(i * 0.12)} x={x} y={y} width={w} height={26} rx={3} fill={i % 4 === 0 ? C.gold : "#c9c2fb"} />
      ))}
      <path className="ta-route" pathLength={1} d="M57 49 V66 H117 V87 M232 49 V60 H158 V125 M54 125 V140 H243 V87" stroke={C.volt} strokeWidth={2.5} fill="none" />
      <text x={160} y={174} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.deep}>place → route → GDSII</text>
    </>
  );
}

function Analog() {
  const sine = (amp: number, y: number) => {
    let p = `M0 ${y}`;
    for (let x = 0; x <= 200; x += 5) p += ` L${x} ${(y - Math.sin((x / 40) * Math.PI * 2) * amp).toFixed(1)}`;
    return p;
  };
  return (
    <>
      <svg x={14} y={50} width={80} height={80} viewBox="0 0 80 80">
        <path className="ta-scroll" style={v({ "--dx": "-40px", animationDuration: "1.4s" })} d={sine(10, 40)} stroke={C.volt} strokeWidth={2.5} fill="none" />
      </svg>
      <path d="M100 90 H120 M190 90 H210" stroke={C.ink} strokeWidth={2} />
      <path d="M120 50 L190 90 L120 130 Z" fill={C.white} stroke={C.volt} strokeWidth={2} />
      <text x={132} y={78} fontSize={14} fontWeight={800} fill={C.ink}>+</text>
      <text x={133} y={112} fontSize={16} fontWeight={800} fill={C.ink}>−</text>
      <svg x={210} y={30} width={100} height={120} viewBox="0 0 100 120">
        <path className="ta-scroll" style={v({ "--dx": "-40px", animationDuration: "1.4s" })} d={sine(36, 60)} stroke={C.gold} strokeWidth={3} fill="none" />
      </svg>
      <text x={160} y={164} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.deep}>op-amp gain stage</text>
    </>
  );
}

function Scripting() {
  const lines = ["$ python3 parse_log.py sim.log", "  errors: 0   warnings: 3", "$ make regress SEED=42", "  128/128 tests PASS"];
  return (
    <>
      <rect x={16} y={14} width={288} height={152} rx={10} fill={C.ink} />
      {[30, 44, 58].map((x, i) => (
        <circle key={x} cx={x} cy={28} r={4.5} fill={[C.red, C.gold, C.green][i]} />
      ))}
      {lines.map((l, i) => (
        <g key={l}>
          <text x={30} y={62 + i * 26} fontSize={11.5} fontFamily="ui-monospace, Menlo, monospace" fill={i % 2 ? "#a7f3d0" : C.white}>{l}</text>
          <rect className="ta-type" style={d(i * 0.9)} x={26} y={48 + i * 26} width={270} height={20} fill={C.ink} />
        </g>
      ))}
      <rect className="ta-cursor" x={30} y={150} width={8} height={4} fill={C.gold} />
    </>
  );
}

function Experienced() {
  return (
    <>
      {["req", "ack", "data"].map((l, i) => (
        <text key={l} x={12} y={44 + i * 40} fontSize={10} fontWeight={700} fill={C.dim}>{l}</text>
      ))}
      <path d="M44 48 H90 V32 H170 V48 H300" stroke={C.volt} strokeWidth={2} fill="none" />
      <path d="M44 88 H130 V72 H138 V88 H150 V72 H230 V88 H300" stroke={C.volt} strokeWidth={2} fill="none" />
      <path d="M134 70 V90" stroke={C.red} strokeWidth={3} />
      <path d="M44 128 H100 L106 120 H220 L226 128 H300 M100 128 L106 136 H220 L226 128" stroke={C.volt} strokeWidth={2} fill="none" />
      <g className="ta-lens">
        <circle cx={0} cy={0} r={20} fill="#ffffff" fillOpacity={0.35} stroke={C.ink} strokeWidth={3} />
        <path d="M14 14 L28 28" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
      </g>
      <g className="ta-pop" style={d(1.6)}>
        <rect x={160} y={146} width={120} height={24} rx={12} fill={C.red} />
        <text x={220} y={162} textAnchor="middle" fontSize={11} fontWeight={800} fill={C.white}>glitch on ack</text>
      </g>
    </>
  );
}

function Career() {
  return (
    <>
      <g className="ta-float">
        <rect x={30} y={30} width={84} height={112} rx={8} fill={C.white} stroke={C.volt} strokeWidth={2} />
        <circle cx={72} cy={58} r={12} fill="#c9c2fb" />
        {[80, 92, 104, 116].map((y, i) => (
          <rect key={y} x={44} y={y} width={i % 2 ? 40 : 56} height={6} rx={3} fill={C.line} />
        ))}
        <text x={72} y={158} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.dim}>Resume</text>
      </g>
      <path className="ta-flow" d="M126 86 H190" stroke={C.gold} strokeWidth={4} />
      <path d="M186 76 L200 86 L186 96" fill="none" stroke={C.gold} strokeWidth={4} />
      <rect x={206} y={30} width={84} height={112} rx={8} fill={C.white} stroke={C.green} strokeWidth={2} />
      <text x={248} y={54} textAnchor="middle" fontSize={11} fontWeight={800} fill={C.ink}>OFFER</text>
      {[66, 78, 90].map((y) => (
        <rect key={y} x={220} y={y} width={56} height={6} rx={3} fill={C.line} />
      ))}
      <g className="ta-pop" style={d(1.2)}>
        <circle cx={248} cy={118} r={14} fill={C.green} />
        <path d="M241 118 l5 5 l9 -10" stroke={C.white} strokeWidth={2.5} fill="none" />
      </g>
      <text x={248} y={158} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.dim}>Placed</text>
    </>
  );
}

const scenes: Record<string, () => ReactNode> = {
  Foundation,
  "RTL design": Rtl,
  "Design verification": Dv,
  "AI-driven DV": AiDv,
  Protocols,
  "SoC, GLS and low power": Soc,
  "Formal and equivalence": Formal,
  "DFT and DFx": Dft,
  "Physical design": Pd,
  "Analog and layout": Analog,
  Scripting,
  "For experienced engineers": Experienced,
  "Career and internship": Career,
};

export default function TrackAnimation({ track, className = "" }: { track: string; className?: string }) {
  const Scene = scenes[track] ?? Dv;
  return (
    <div className={`overflow-hidden ${className}`}>
      <svg viewBox="0 0 320 180" className="ta block w-full h-auto" aria-hidden="true" focusable="false">
        <rect width={320} height={180} fill={C.bg} />
        <Scene />
      </svg>
    </div>
  );
}
