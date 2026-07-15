import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import DottedBackground from "../ui/DottedBackground";
import ScrollArrow from "../ui/ScrollArrow";
import Button from "../ui/Button";
import { FiArrowDownRight, FiDownload, FiDatabase, FiCpu, FiServer } from "react-icons/fi";

const capabilities = [
  { icon: FiServer, label: "REST APIs & jobs" },
  { icon: FiDatabase, label: "Postgres & MongoDB" },
  { icon: FiCpu, label: "TensorFlow inference" },
];

const statusStates = [
  { label: "operational", className: "border-emerald-300/20 bg-emerald-300/10 text-emerald-200", dot: "bg-emerald-300" },
  { label: "training", className: "border-amber-300/20 bg-amber-300/10 text-amber-100", dot: "bg-amber-300" },
  { label: "deployed", className: "border-accent-blue/20 bg-accent-blue/10 text-accent-blue", dot: "bg-accent-blue" },
];

function FlowLine({ d, reverse = false, active, reducedMotion }) {
  return (
    <>
      <path d={d} fill="none" stroke="rgba(103,232,249,.18)" strokeWidth="1.2" />
      <motion.path d={d} fill="none" stroke="rgba(103,232,249,.85)" strokeWidth="1.2" strokeDasharray="3 7" strokeLinecap="round" animate={active && !reducedMotion ? { strokeDashoffset: reverse ? [0, 36] : [0, -36] } : { strokeDashoffset: 0 }} transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }} />
    </>
  );
}

function ArchitectureVisual() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [statusIndex, setStatusIndex] = useState(0);
  const status = statusStates[statusIndex];

  useEffect(() => {
    if (!isInView || reduceMotion) return undefined;
    const timer = window.setInterval(() => setStatusIndex((index) => (index + 1) % statusStates.length), 4000);
    return () => window.clearInterval(timer);
  }, [isInView, reduceMotion]);

  return (
    <div ref={ref} role="img" className="relative mx-auto w-full max-w-[500px]" aria-label="Live backend and machine-learning system architecture illustration">
      <div className="absolute -inset-10 rounded-full bg-accent-indigo/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-white/[.12] bg-[#0d1625]/85 p-5 shadow-[0_28px_70px_rgba(0,0,0,.35)] backdrop-blur-xl">
        <div className="mb-6 flex items-center gap-2 border-b border-white/[.08] pb-4">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300/60" /><span className="h-2.5 w-2.5 rounded-full bg-amber-200/60" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300/60" />
          <span className="ml-3 font-mono text-[11px] tracking-wide text-text-secondary">system-architecture</span>
          <div className={`ml-auto min-w-[91px] rounded-full border px-2 py-1 text-center font-mono text-[10px] ${status.className}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={status.label} initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} transition={{ duration: 0.22 }} className="inline-flex items-center gap-1.5"><span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />{status.label}</motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative">
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <FlowLine d="M 37 18 H 63" active={isInView} reducedMotion={reduceMotion} />
            <FlowLine d="M 75 30 V 49 H 25" active={isInView} reducedMotion={reduceMotion} />
            <FlowLine d="M 75 49 V 57" active={isInView} reducedMotion={reduceMotion} reverse />
          </svg>
          <div className="relative grid grid-cols-2 gap-x-10 gap-y-16">
            <div className="rounded-xl border border-accent-blue/25 bg-accent-blue/[.08] p-3 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-accent-blue">Client</p><p className="mt-1 text-xs font-bold text-text-primary">React interface</p>
            </div>
            <div className="rounded-xl border border-accent-indigo/30 bg-accent-indigo/[.1] p-3 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-accent-indigo">API layer</p><p className="mt-1 text-xs font-bold text-text-primary">Auth · REST · Jobs</p>
            </div>
            <div className="rounded-xl border border-white/[.1] bg-white/[.035] p-4 text-left">
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-accent-blue">Data</p><p className="mt-1.5 text-sm font-bold text-text-primary">Postgres + MongoDB</p><p className="mt-1 text-[11px] leading-4 text-text-secondary">Structured data and reliable persistence.</p>
            </div>
            <div className="rounded-xl border border-white/[.1] bg-white/[.035] p-4 text-left">
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-violet-300">Inference</p><p className="mt-1.5 text-sm font-bold text-text-primary">TensorFlow inference</p><p className="mt-1 text-[11px] leading-4 text-text-secondary">Model predictions served through application APIs.</p>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-white/[.08] pt-4 font-mono text-[10px] text-text-secondary">
          <span>p95 latency: <span className="text-text-primary">84ms</span></span><span className="text-accent-blue">inference: 340ms avg</span>
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-text-secondary"><span>BUILD → TEST → SHIP<span className={isInView && !reduceMotion ? "ml-1 inline-block animate-pulse text-accent-blue" : "ml-1 inline-block text-accent-blue"}>▋</span></span><span>backend / ml</span></div>
      </div>
    </div>
  );
}

const headlineLines = ["Reliable systems.", "Models in", "production."];

export default function Hero() {
  return (
    <section className="relative flex min-h-[min(860px,100svh)] items-center overflow-hidden px-5">
      <DottedBackground /><div className="hero-grid absolute inset-0" />
      <div className="absolute left-[5%] top-1/4 h-80 w-80 rounded-full bg-accent-indigo/20 blur-[130px]" /><div className="absolute bottom-[8%] right-[3%] h-72 w-72 rounded-full bg-accent-blue/10 blur-[130px]" />
      <div className="relative z-10 site-container grid items-center gap-14 py-24 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
        <div className="text-center lg:text-left">
          <motion.p className="mb-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase section-kicker text-slate-300" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}><span className="h-2 w-2 rounded-full bg-accent-blue" /> Backend engineer · ML builder</motion.p>
          <h1 className="mb-7 text-5xl font-extrabold leading-[1.04] tracking-[-.055em] text-text-primary sm:text-6xl md:text-7xl">
            {headlineLines.map((line, index) => <motion.span key={line} className={index === 0 ? "block" : "block text-slate-300"} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.52, delay: 0.15 + index * 0.12, ease: "easeOut" }}>{line}</motion.span>)}
          </h1>
          <motion.p className="mx-auto max-w-xl text-base leading-relaxed text-text-secondary md:text-lg lg:mx-0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.55 }}>I build dependable APIs, data-driven backends, and ML-powered features that turn complex problems into products people can use.</motion.p>
          <motion.div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-3 lg:justify-start" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.65 }}>{capabilities.map(({ icon: Icon, label }) => <span key={label} className="inline-flex items-center gap-2 text-xs font-semibold text-text-secondary"><Icon className="h-4 w-4 text-accent-blue" />{label}</span>)}</motion.div>
          <motion.div className="mb-10 mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.74 }}><Button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} icon={FiArrowDownRight} className="w-full rounded-full px-7 py-3.5 text-base sm:w-auto">View selected work</Button><Button variant="outline" icon={FiDownload} href="/resume.pdf" download className="w-full rounded-full px-7 py-3.5 text-base sm:w-auto">Download résumé</Button></motion.div>
          <div className="flex items-center justify-center gap-8 border-t border-white/[.08] pt-7 sm:gap-12 lg:justify-start">{[["03+", "Internships"], ["06+", "Projects"], ["2026", "Graduate"]].map(([value, label]) => <div key={label} className="flex flex-col"><p className="text-2xl font-extrabold tracking-tight text-text-primary">{value}</p><p className="mt-1 text-[11px] uppercase tracking-wider text-text-secondary">{label}</p></div>)}</div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .25 }} className="hidden lg:block"><ArchitectureVisual /></motion.div>
      </div>
      <ScrollArrow />
    </section>
  );
}
