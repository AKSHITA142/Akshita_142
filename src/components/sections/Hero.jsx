import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import DottedBackground from "../ui/DottedBackground";
import ScrollArrow from "../ui/ScrollArrow";
import Button from "../ui/Button";
import { FiArrowDownRight, FiDatabase, FiDownload, FiGlobe, FiLock, FiServer, FiTool, FiUser, FiCpu, FiCheckSquare, FiShield, FiActivity, FiLayers, FiCode, FiBriefcase } from "react-icons/fi";
import { FaGraduationCap, FaRocket } from "react-icons/fa";

const technologies = ["Python", "FastAPI", "LangChain", "PostgreSQL", "Docker"];

function FlowLine({ d, active, reducedMotion, reverse = false, highlighted = false }) {
  return (
    <>
      <path d={d} fill="none" stroke={highlighted ? "rgba(127, 184, 155, 0.2)" : "rgba(255,255,255,.13)"} strokeWidth={highlighted ? "2.5" : "1.35"} className="transition-all duration-300" />
      <motion.path
        d={d}
        fill="none"
        stroke={highlighted ? "#7fb89b" : "rgba(127,184,155,.84)"}
        strokeWidth={highlighted ? "1.8" : "1.35"}
        strokeDasharray="3 7"
        strokeLinecap="round"
        animate={active && !reducedMotion ? { strokeDashoffset: reverse ? [0, 32] : [0, -32] } : { strokeDashoffset: 0 }}
        transition={{ duration: highlighted ? 1.5 : 2.3, repeat: Infinity, ease: "linear" }}
      />
    </>
  );
}

function WorkflowCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [hoveredNode, setHoveredNode] = useState(null);

  const nodeHoverProps = (nodeKey) => ({
    whileHover: {
      y: -3,
      scale: 1.02,
      borderColor: "rgba(127, 184, 155, 0.4)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
    },
    transition: { type: "spring", stiffness: 300, damping: 20 },
    onMouseEnter: () => setHoveredNode(nodeKey),
    onMouseLeave: () => setHoveredNode(null),
    className: "absolute rounded-lg border border-white/[.1] bg-[#121718]/95 px-1.5 py-1 text-center cursor-pointer transition-all duration-300 flex flex-col justify-center items-center overflow-hidden",
  });

  const CompactNode = ({ nodeKey, className, label, title, detail, icon: Icon }) => (
    <motion.div {...nodeHoverProps(nodeKey)} className={`${nodeHoverProps(nodeKey).className} ${className}`}>
      <p className="font-mono text-[7.5px] font-medium uppercase tracking-[.1em] text-accent-blue m-0 leading-none">{label}</p>
      {Icon && <Icon className="mx-auto mt-1 text-[15px] text-accent-blue shrink-0" />}
      <p className={`${Icon ? "mt-0.5" : "mt-1"} text-[9.5px] font-bold leading-tight text-white m-0`}>{title}</p>
      {detail && <p className="mt-0.5 text-[7.5px] leading-none text-slate-400 m-0">{detail}</p>}
    </motion.div>
  );

  const OrchestrationNode = ({ nodeKey, className }) => (
    <motion.div
      {...nodeHoverProps(nodeKey)}
      className={`${nodeHoverProps(nodeKey).className} ${className} !justify-start !items-stretch !p-2 text-left`}
    >
      <p className="font-mono text-[8px] font-semibold uppercase tracking-[.12em] text-accent-blue text-center mb-1 leading-none">
        AI Orchestration
      </p>
      <div className="flex flex-col gap-1 w-full">
        <div className="flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.05] rounded px-1.5 py-0.5 text-[8.5px] text-white">
          <FiUser className="w-2.5 h-2.5 text-accent-blue shrink-0" />
          <span className="font-medium">Agent</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.05] rounded px-1.5 py-0.5 text-[8.5px] text-white">
          <FiTool className="w-2.5 h-2.5 text-accent-blue shrink-0" />
          <span className="font-medium">Tools</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.05] rounded px-1.5 py-0.5 text-[8.5px] text-white">
          <FiCpu className="w-2.5 h-2.5 text-accent-blue shrink-0" />
          <span className="font-medium">Memory</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.05] rounded px-1.5 py-0.5 text-[8.5px] text-white">
          <FiCheckSquare className="w-2.5 h-2.5 text-accent-blue shrink-0" />
          <span className="font-medium">Planner</span>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div ref={ref} role="img" aria-label="An API to AI workflow showing a FastAPI service, AI agent, data stores, and a response" className="relative mx-auto w-full max-w-[520px]">
      <div className="absolute -inset-12 rounded-full bg-accent-indigo/[.12] blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-white/[.08] bg-[#111314]/95 p-5 shadow-[0_28px_70px_rgba(0,0,0,.4)] backdrop-blur-xl">
        <div className="mb-5 flex items-center gap-2 border-b border-white/[.08] pb-4 text-slate-400">
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" /><span className="h-2.5 w-2.5 rounded-full bg-white/40" /><span className="h-2.5 w-2.5 rounded-full bg-accent-blue/75" />
          <span className="ml-3 font-mono text-[11px] tracking-wide text-slate-300">ai-request-flow</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-accent-blue/20 bg-accent-blue/[.08] px-2 py-1 font-mono text-[10px] text-accent-blue"><span className="h-1.5 w-1.5 rounded-full bg-accent-blue animate-pulse-gentle" />architecture</span>
        </div>

        <div className="relative h-[318px]">
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 480 318" preserveAspectRatio="none" aria-hidden="true">
            <defs><marker id="flow-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M 0 0 L 8 4 L 0 8 z" fill="#7fb89b" /></marker></defs>
            <FlowLine d="M 62 104 H 84" active={isInView} highlighted={hoveredNode === "input" || hoveredNode === "api"} reducedMotion={reduceMotion} />
            <FlowLine d="M 171 104 H 196" active={isInView} highlighted={hoveredNode === "api" || hoveredNode === "ai"} reducedMotion={reduceMotion} />
            <FlowLine d="M 314 104 H 337" active={isInView} highlighted={hoveredNode === "ai" || hoveredNode === "retrieval"} reducedMotion={reduceMotion} />
            <FlowLine d="M 437 104 H 455" active={isInView} highlighted={hoveredNode === "retrieval" || hoveredNode === "data"} reducedMotion={reduceMotion} />
            <FlowLine d="M 255 62 V 78" active={isInView} highlighted={hoveredNode === "models" || hoveredNode === "ai"} reducedMotion={reduceMotion} />
            <FlowLine d="M 127 134 V 163" active={isInView} highlighted={hoveredNode === "api" || hoveredNode === "auth"} reducedMotion={reduceMotion} />
            <FlowLine d="M 255 151 V 190 H 340" active={isInView} highlighted={hoveredNode === "ai" || hoveredNode === "tools"} reducedMotion={reduceMotion} />
            <FlowLine d="M 388 135 V 190" active={isInView} highlighted={hoveredNode === "retrieval" || hoveredNode === "tools"} reducedMotion={reduceMotion} reverse />
            <FlowLine d="M 255 151 V 244" active={isInView} highlighted={hoveredNode === "ai" || hoveredNode === "monitoring"} reducedMotion={reduceMotion} />
            <FlowLine d="M 350 256 V 261 H 327" active={isInView} highlighted={hoveredNode === "tools" || hoveredNode === "monitoring"} reducedMotion={reduceMotion} reverse />
            
            {/* Connections from DB (data) to tools, monitoring, and bottom panel */}
            <FlowLine d="M 461 135 V 223 H 456" active={isInView} highlighted={hoveredNode === "data" || hoveredNode === "tools"} reducedMotion={reduceMotion} />
            <FlowLine d="M 461 135 V 261 H 327" active={isInView} highlighted={hoveredNode === "data" || hoveredNode === "monitoring"} reducedMotion={reduceMotion} />
            
            {/* Connections to/from bottom panel */}
            <FlowLine d="M 240 278 V 282" active={isInView} highlighted={hoveredNode === "monitoring"} reducedMotion={reduceMotion} />
          </svg>
          <CompactNode nodeKey="models" className="left-[40%] top-0 h-[62px] w-[30%]" label="LLM providers" title="OpenAI · Gemini" />
          <CompactNode nodeKey="input" className="left-0 top-[78px] h-[57px] w-[13%]" label="clients" title="Web" icon={FiGlobe} />
          <CompactNode nodeKey="api" className="left-[17.5%] top-[78px] h-[57px] w-[18%]" label="API gateway" title="FastAPI" icon={FiServer} />
          <OrchestrationNode nodeKey="ai" className="left-[41%] top-[78px] h-[148px] w-[24%]" />
          <CompactNode nodeKey="retrieval" className="left-[70%] top-[78px] h-[57px] w-[21%]" label="retrieval" title="pgvector" detail="Vector store" icon={FiDatabase} />
          <CompactNode nodeKey="data" className="right-0 top-[78px] h-[57px] w-[8%] min-w-[38px]" label="data" title="DB" icon={FiDatabase} />
          <CompactNode nodeKey="auth" className="left-[17.5%] top-[163px] h-[58px] w-[18%]" label="security" title="JWT / OAuth" icon={FiLock} />
          <CompactNode nodeKey="tools" className="left-[70%] top-[190px] h-[66px] w-[27%]" label="tools & integrations" title="Search · docs · custom APIs" icon={FiTool} />
          <CompactNode nodeKey="monitoring" className="left-[26%] top-[244px] h-[34px] w-[42%] !py-1" label="monitoring & observability" title="Logs  ·  Metrics  ·  Tracing  ·  Alerts" />

          {/* Bottom horizontal panel */}
          <div className="absolute left-0 right-0 bottom-0 flex items-center justify-between rounded-xl border border-white/[.08] bg-black/20 px-2 py-2 text-[6.5px] font-bold tracking-wider text-slate-300">
            <div className="flex flex-1 items-center justify-center gap-1">
              <FiGlobe className="h-2.5 w-2.5 text-accent-blue shrink-0" />
              <span className="whitespace-nowrap">Scalable APIs</span>
            </div>
            <div className="h-4 w-px bg-white/[0.08]" />
            <div className="flex flex-1 items-center justify-center gap-1">
              <FiCpu className="h-2.5 w-2.5 text-accent-blue shrink-0" />
              <span className="whitespace-nowrap">AI Automation</span>
            </div>
            <div className="h-4 w-px bg-white/[0.08]" />
            <div className="flex flex-1 items-center justify-center gap-1">
              <FiShield className="h-2.5 w-2.5 text-accent-blue shrink-0" />
              <span className="whitespace-nowrap">Secure by Design</span>
            </div>
            <div className="h-4 w-px bg-white/[0.08]" />
            <div className="flex flex-1 items-center justify-center gap-1">
              <FiActivity className="h-2.5 w-2.5 text-accent-blue shrink-0" />
              <span className="whitespace-nowrap">Real-time Processing</span>
            </div>
            <div className="h-4 w-px bg-white/[0.08]" />
            <div className="flex flex-1 items-center justify-center gap-1">
              <FiLayers className="h-2.5 w-2.5 text-accent-blue shrink-0" />
              <span className="whitespace-nowrap">Clean Architecture</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const headlineLines = ["Scalable backends.", "AI automation."];

function TypewriterHeading() {
  const reduceMotion = useReducedMotion();
  const fullHeading = headlineLines.join("");
  const [charactersShown, setCharactersShown] = useState(reduceMotion ? fullHeading.length : 0);

  useEffect(() => {
    if (reduceMotion || charactersShown >= fullHeading.length) return undefined;

    const currentCharacter = fullHeading[charactersShown];
    const delay = charactersShown === 0 ? 220 : /[.,]/.test(currentCharacter) ? 240 : 52;
    const timer = window.setTimeout(() => setCharactersShown((count) => count + 1), delay);
    return () => window.clearTimeout(timer);
  }, [charactersShown, fullHeading, reduceMotion]);

  let consumedCharacters = 0;
  return (
    <h1 aria-label={headlineLines.join(" ")} className="mb-5 text-2xl font-extrabold leading-[1.2] tracking-[-0.03em] text-text-primary sm:text-3xl lg:text-4xl xl:text-5xl">
      {headlineLines.map((line, index) => {
        const visibleCharacters = Math.max(0, Math.min(line.length, charactersShown - consumedCharacters));
        const isTypingThisLine = charactersShown >= consumedCharacters && charactersShown < consumedCharacters + line.length;
        consumedCharacters += line.length;
        return (
          <span key={line} aria-hidden="true" className={index === 0 ? "block text-text-primary" : "block text-text-secondary"}>
            {line.slice(0, visibleCharacters)}
            {isTypingThisLine && <span className="ml-1 inline-block animate-pulse text-accent-blue">▋</span>}
          </span>
        );
      })}
    </h1>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[min(760px,100svh)] items-center overflow-hidden px-5">
      <DottedBackground /><div className="hero-grid absolute inset-0" />
      <div className="absolute left-[4%] top-[20%] h-72 w-72 rounded-full bg-accent-indigo/[.16] blur-[125px]" /><div className="absolute bottom-[10%] right-[6%] h-64 w-64 rounded-full bg-accent-blue/[.09] blur-[125px]" />
      <div className="relative z-10 site-container grid items-center gap-10 py-20 lg:grid-cols-[.93fr_1.07fr] lg:gap-8 lg:py-16">
        <div className="text-center lg:text-left">
          <motion.p className="mb-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase section-kicker text-text-secondary" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}><span className="h-2 w-2 rounded-full bg-accent-blue animate-pulse-gentle" /> Backend engineer · AIML developer</motion.p>
          <TypewriterHeading />
          <motion.p className="mx-auto max-w-[510px] text-base leading-relaxed text-text-secondary md:text-[17px] lg:mx-0" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>I design APIs, AI workflows, and data systems that turn complex requirements into dependable software.</motion.p>
          <motion.div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.5 }}>
            {technologies.map((technology) => (
              <motion.span
                key={technology}
                whileHover={{ scale: 1.05, borderColor: "rgba(127,184,155,0.4)" }}
                className="rounded-full border border-border bg-surface-alt px-3 py-1.5 font-mono text-[11px] text-text-secondary cursor-default transition-all duration-200"
              >
                {technology}
              </motion.span>
            ))}
          </motion.div>
          <motion.div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.58 }}>
            <Button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} icon={FiArrowDownRight} className="w-full rounded-full px-6 py-3 text-sm sm:w-auto">Explore engineering work</Button>
            <Button variant="outline" icon={FiDownload} href="/resume.pdf" download className="w-full rounded-full px-6 py-3 text-sm sm:w-auto">Download résumé</Button>
          </motion.div>
          <motion.div 
            className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-white/[.08] pt-4 sm:grid-cols-4" 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.45, delay: 0.7 }}
          >
            {[
              { icon: FiCode, iconText: "</>", value: "500+", label: "DSA Problems Solved" },
              { icon: FaRocket, value: "03+", label: "Projects Built" },
              { icon: FiBriefcase, value: "01", label: "Industry Experiences" },
              { icon: FaGraduationCap, value: "2028", label: "B.Tech Graduate" }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="flex flex-col items-center justify-center text-center">
                  {stat.iconText ? (
                    <span className="text-[18px] text-accent-blue mb-1.5 font-medium filter drop-shadow-[0_0_5px_rgba(127,184,155,0.4)]">
                      {stat.iconText}
                    </span>
                  ) : (
                    <Icon className="text-[18px] text-accent-blue mb-1.5 filter drop-shadow-[0_0_5px_rgba(127,184,155,0.4)]" />
                  )}
                  <p className="text-xl font-extrabold tracking-tight text-white leading-tight">{stat.value}</p>
                  <p className="mt-0.5 text-[9.5px] font-medium leading-tight text-slate-400">{stat.label}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .96, x: 16 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .65, delay: .18 }} className="hidden lg:block"><WorkflowCard /></motion.div>
      </div>
      <ScrollArrow />
    </section>
  );
}
