import {
  BookOpen,
  Cpu,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartHandshake,
  Languages,
  Palette,
  PenTool,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";

export function CompetencyHexDiagram() {
  const nodes = [
    { label: "Create", color: "#0b58a8", x: 185, y: 52, Icon: PenTool },
    { label: "Evaluate", color: "#84cc16", x: 258, y: 95, Icon: ShieldCheck },
    { label: "Analyze", color: "#e31e24", x: 258, y: 185, Icon: TrendingUp },
    { label: "Apply", color: "#f59e0b", x: 185, y: 228, Icon: Sparkles },
    { label: "Understand", color: "#0d9488", x: 112, y: 185, Icon: UserCheck },
    { label: "Remember", color: "#0a1d4e", x: 112, y: 95, Icon: Search },
  ];

  return (
    <div
      className="relative flex items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6 shadow-sm"
      style={{ minHeight: 290 }}
    >
      <div className="relative w-[330px] h-[270px]">
        <svg
          viewBox="0 0 370 280"
          className="w-full h-full"
          aria-label="Competency Based Curriculum cycle diagram"
        >
          <circle
            cx="185"
            cy="140"
            r="84"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
          <text
            x="185"
            y="135"
            textAnchor="middle"
            fill="#0a1d4e"
            fontSize="13"
            fontWeight="800"
          >
            BLOOM&apos;S
          </text>
          <text
            x="185"
            y="153"
            textAnchor="middle"
            fill="#0b58a8"
            fontSize="12"
            fontWeight="700"
          >
            COMPETENCY
          </text>
          {nodes.map((n) => (
            <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
              <polygon
                points="0,-34 30,-17 30,17 0,34 -30,17 -30,-17"
                fill={n.color}
                stroke="#ffffff"
                strokeWidth="3"
              />
              <text
                x="0"
                y="5"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="10"
                fontWeight="800"
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function HolisticDiamondDiagram() {
  const tiles = [
    { label: "Languages", color: "#f8c630", text: "#0a1d4e", Icon: Languages },
    { label: "Social & Env.", color: "#f59e0b", text: "#ffffff", Icon: Globe },
    { label: "Sciences", color: "#ea580c", text: "#ffffff", Icon: FlaskConical },
    { label: "Maths", color: "#e31e24", text: "#ffffff", Icon: Cpu },
    { label: "Performing Arts", color: "#dc2626", text: "#ffffff", Icon: Sparkles },
    { label: "Visual Arts", color: "#ef4444", text: "#ffffff", Icon: Palette },
    { label: "Value Ed.", color: "#0b58a8", text: "#ffffff", Icon: HeartHandshake },
    { label: "Leadership", color: "#0a1d4e", text: "#ffffff", Icon: Users },
    { label: "ICT", color: "#1e3a8a", text: "#ffffff", Icon: BookOpen },
  ];

  return (
    <div
      className="flex items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-orange-50/60 via-white to-slate-50 p-6 shadow-sm"
      style={{ minHeight: 290 }}
    >
      <div className="grid grid-cols-3 gap-3 max-w-[300px] w-full">
        {tiles.map(({ label, color, text, Icon }) => (
          <div
            key={label}
            className="flex flex-col items-center justify-center rounded-xl p-3 text-center shadow-sm transition-transform hover:-translate-y-0.5"
            style={{ background: color, color: text, minHeight: 78 }}
          >
            <Icon className="w-5 h-5 mb-1.5" />
            <span className="text-[11px] font-extrabold leading-tight">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FocusCapDiagram() {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-amber-50 p-6 shadow-sm text-center"
      style={{ minHeight: 290 }}
    >
      <div
        className="flex items-center justify-center rounded-full shadow-lg mb-4"
        style={{
          width: 156,
          height: 156,
          background: "linear-gradient(135deg, #e31e24 0%, #ea580c 100%)",
          border: "8px solid #ffffff",
        }}
      >
        <GraduationCap className="w-20 h-20 text-white" />
      </div>
      <div className="inline-flex items-center gap-2 rounded-full bg-[#0a1d4e] px-4 py-1.5 text-xs font-extrabold text-white shadow">
        <span className="text-[#f8c630]">★</span> NEP-Aligned Focus Areas
      </div>
    </div>
  );
}
