import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/* ── Animated dashed flow line (reused from Hero style) ── */
function FlowLine({ d, active, reducedMotion, reverse = false, isHovered = false }) {
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={isHovered ? "rgba(127, 184, 155, 0.28)" : "rgba(127, 184, 155, 0.14)"}
        strokeWidth={isHovered ? "1.2" : "0.9"}
        className="transition-all duration-300"
      />
      <motion.path
        d={d}
        fill="none"
        stroke={isHovered ? "#7fb89b" : "rgba(127,184,155,.62)"}
        strokeWidth={isHovered ? "1.4" : "1"}
        strokeDasharray="3 6"
        strokeLinecap="round"
        className="transition-all duration-300"
        animate={
          active && !reducedMotion
            ? { strokeDashoffset: reverse ? [0, 28] : [0, -28] }
            : { strokeDashoffset: 0 }
        }
        transition={{
          duration: isHovered ? 1.25 : 2.2,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </>
  );
}

/* ── Compact node box ── */
function MiniNode({ label, icon, x, y, w, h, isHovered = false }) {
  return (
    <motion.g
      animate={{
        x,
        y: isHovered ? y - 1.5 : y,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
    >
      <rect
        width={w}
        height={h}
        rx="4"
        fill="rgba(17, 19, 20, 0.94)"
        stroke={isHovered ? "rgba(127, 184, 155, 0.35)" : "rgba(255,255,255,0.08)"}
        strokeWidth={isHovered ? "1" : "0.8"}
        className="transition-all duration-300"
      />
      {icon && (
        <text
          x={w / 2}
          y={h * 0.38}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="11"
          fill={isHovered ? "rgba(127,184,155,1)" : "rgba(127,184,155,0.75)"}
          className="transition-colors duration-300"
        >
          {icon}
        </text>
      )}
      <text
        x={w / 2}
        y={icon ? h * 0.72 : h * 0.52}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="7.2"
        fontWeight={isHovered ? "700" : "600"}
        fontFamily="'Manrope', sans-serif"
        fill={isHovered ? "#ffffff" : "rgba(243, 244, 246, 0.85)"}
        className="transition-colors duration-300"
      >
        {label}
      </text>
    </motion.g>
  );
}

/* ── Architecture definitions per project ── */
const architectures = {
  /* Questonaut — Rails gamified habit tracker */
  questonaut: {
    nodes: [
      { label: "Browser", icon: "🌐", x: 8, y: 42, w: 48, h: 34 },
      { label: "Rails", icon: "⚡", x: 72, y: 30, w: 58, h: 48 },
      { label: "Hotwire", x: 72, y: 88, w: 58, h: 24 },
      { label: "PostgreSQL", icon: "🗄", x: 150, y: 30, w: 65, h: 48 },
      { label: "Redis", icon: "⚡", x: 150, y: 88, w: 65, h: 24 },
      { label: "Gamification", x: 232, y: 36, w: 68, h: 28 },
      { label: "Progress API", x: 232, y: 72, w: 68, h: 28 },
    ],
    lines: [
      "M 56 59 H 72",
      "M 130 54 H 150",
      "M 101 78 V 88",
      "M 215 54 H 232",
      "M 215 100 H 232",
      "M 182 78 V 88",
      "M 266 64 V 72",
    ],
  },

  /* Mission Control — Tauri desktop app */
  "mission-control": {
    nodes: [
      { label: "Linux UI", icon: "🖥", x: 8, y: 38, w: 52, h: 38 },
      { label: "Tauri", icon: "⚙", x: 76, y: 22, w: 60, h: 48 },
      { label: "TypeScript", x: 76, y: 80, w: 60, h: 24 },
      { label: "System API", icon: "🔧", x: 156, y: 22, w: 60, h: 34 },
      { label: "Monitoring", icon: "📊", x: 156, y: 66, w: 60, h: 34 },
      { label: "Workflows", x: 232, y: 22, w: 66, h: 34 },
      { label: "Context Store", x: 232, y: 66, w: 66, h: 34 },
    ],
    lines: [
      "M 60 57 H 76",
      "M 136 46 H 156",
      "M 106 70 V 80",
      "M 216 39 H 232",
      "M 216 83 H 232",
      "M 186 56 V 66",
      "M 265 56 V 66",
    ],
  },

  /* Code Quality Guardian — AI agent skill */
  "code-quality-guardian": {
    nodes: [
      { label: "Code Input", icon: "📝", x: 8, y: 38, w: 56, h: 38 },
      { label: "AI Agent", icon: "🤖", x: 80, y: 22, w: 62, h: 52 },
      { label: "Scope Check", x: 158, y: 22, w: 60, h: 28 },
      { label: "Verify", x: 158, y: 58, w: 60, h: 28 },
      { label: "Constraints", x: 234, y: 22, w: 66, h: 28 },
      { label: "Report", icon: "✓", x: 234, y: 58, w: 66, h: 28 },
      { label: "Quality Gate", x: 120, y: 88, w: 80, h: 22 },
    ],
    lines: [
      "M 64 57 H 80",
      "M 142 48 H 158",
      "M 142 48 L 158 72",
      "M 218 36 H 234",
      "M 218 72 H 234",
      "M 188 50 V 58",
      "M 160 88 V 86",
    ],
  },

  /* ML Pipeline Dashboard */
  "ml-pipeline-dashboard": {
    nodes: [
      { label: "Data Ingest", icon: "📥", x: 8, y: 38, w: 56, h: 38 },
      { label: "TensorFlow", icon: "🧠", x: 80, y: 22, w: 62, h: 52 },
      { label: "Training", x: 80, y: 84, w: 62, h: 24 },
      { label: "Metrics API", icon: "📊", x: 158, y: 28, w: 60, h: 38 },
      { label: "Alerts", x: 158, y: 76, w: 60, h: 32 },
      { label: "React UI", icon: "⚛", x: 234, y: 28, w: 66, h: 38 },
      { label: "Dashboard", x: 234, y: 76, w: 66, h: 32 },
    ],
    lines: [
      "M 64 57 H 80",
      "M 142 48 H 158",
      "M 111 74 V 84",
      "M 218 47 H 234",
      "M 218 92 H 234",
      "M 188 66 V 76",
      "M 267 66 V 76",
    ],
  },

  /* Smart Study Planner */
  "smart-study-planner": {
    nodes: [
      { label: "Student", icon: "👤", x: 8, y: 38, w: 48, h: 38 },
      { label: "Next.js", icon: "▲", x: 72, y: 22, w: 58, h: 48 },
      { label: "Schedule UI", x: 72, y: 80, w: 58, h: 24 },
      { label: "OpenAI", icon: "🤖", x: 148, y: 22, w: 60, h: 38 },
      { label: "MongoDB", icon: "🍃", x: 148, y: 70, w: 60, h: 34 },
      { label: "Optimizer", x: 226, y: 22, w: 72, h: 28 },
      { label: "Spaced Rep.", x: 226, y: 58, w: 72, h: 28 },
      { label: "Analytics", x: 226, y: 92, w: 72, h: 22 },
    ],
    lines: [
      "M 56 57 H 72",
      "M 130 46 H 148",
      "M 101 70 V 80",
      "M 208 41 H 226",
      "M 208 87 H 226",
      "M 178 60 V 70",
      "M 262 50 V 58",
      "M 262 86 V 92",
    ],
  },

  /* DevLog CLI */
  "devlog-cli": {
    nodes: [
      { label: "Terminal", icon: "▸", x: 8, y: 38, w: 52, h: 38 },
      { label: "Node.js", icon: "⬢", x: 76, y: 22, w: 58, h: 48 },
      { label: "CLI Parser", x: 76, y: 80, w: 58, h: 24 },
      { label: "Git API", icon: "⎇", x: 150, y: 22, w: 60, h: 34 },
      { label: "Markdown", icon: "📄", x: 150, y: 66, w: 60, h: 34 },
      { label: "Export", x: 226, y: 22, w: 72, h: 34 },
      { label: "Log Store", x: 226, y: 66, w: 72, h: 34 },
    ],
    lines: [
      "M 60 57 H 76",
      "M 134 46 H 150",
      "M 105 70 V 80",
      "M 210 39 H 226",
      "M 210 83 H 226",
      "M 180 56 V 66",
      "M 262 56 V 66",
    ],
  },
};

/* ── Helper to derive architecture key from project title ── */
function getArchKey(title) {
  const slug = title.toLowerCase().replace(/\s+/g, "-");
  if (architectures[slug]) return slug;
  // Try partial match
  for (const key of Object.keys(architectures)) {
    if (slug.includes(key) || key.includes(slug)) return key;
  }
  return null;
}

/* ── Main component ── */
export default function ProjectArchitecture({ projectTitle, isHovered = false }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });
  const reduceMotion = useReducedMotion();

  const key = getArchKey(projectTitle);
  const arch = key ? architectures[key] : null;

  if (!arch) {
    // Fallback: generic architecture placeholder
    return (
      <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-[#111314] to-[#0d0f10]">
        <span className="font-mono text-[10px] text-slate-500">architecture</span>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="h-full w-full relative overflow-hidden bg-gradient-to-br from-[#0e1011] via-[#111314] to-[#0d0f10]"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.04] transition-opacity duration-300"
        style={{
          backgroundImage:
            "linear-gradient(rgba(127,184,155,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(127,184,155,.4) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          opacity: isHovered ? 0.08 : 0.04,
        }}
      />

      {/* Subtle glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-28 w-40 rounded-full bg-accent-blue/5 transition-all duration-500"
        style={{
          transform: `translate(-50%, -50%) scale(${isHovered ? 1.25 : 1})`,
          backgroundColor: isHovered ? "rgba(127, 184, 155, 0.12)" : "rgba(127, 184, 155, 0.05)",
          filter: "blur(50px)",
        }}
      />

      <svg
        className="relative w-full h-full"
        viewBox="0 0 310 120"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        {/* Flow lines */}
        {arch.lines.map((d, i) => (
          <FlowLine
            key={i}
            d={d}
            active={isInView}
            reducedMotion={reduceMotion}
            reverse={i % 3 === 0}
            isHovered={isHovered}
          />
        ))}

        {/* Nodes */}
        {arch.nodes.map((node, i) => (
          <MiniNode key={i} {...node} isHovered={isHovered} />
        ))}
      </svg>
    </div>
  );
}
