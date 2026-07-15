import { motion } from "framer-motion";
import DottedBackground from "../ui/DottedBackground";
import ScrollArrow from "../ui/ScrollArrow";
import Button from "../ui/Button";
import { FiArrowDownRight, FiDownload, FiDatabase, FiCpu, FiServer } from "react-icons/fi";

const capabilities = [
  { icon: FiServer, label: "APIs & services" },
  { icon: FiDatabase, label: "Data systems" },
  { icon: FiCpu, label: "AI integration" },
];

function ArchitectureVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[500px]" aria-label="Backend and AI system architecture illustration">
      <div className="absolute -inset-10 rounded-full bg-accent-indigo/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-white/[.12] bg-[#0d1625]/85 p-5 shadow-[0_28px_70px_rgba(0,0,0,.35)] backdrop-blur-xl">
        <div className="mb-6 flex items-center gap-2 border-b border-white/[.08] pb-4">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300/60" /><span className="h-2.5 w-2.5 rounded-full bg-amber-200/60" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300/60" />
          <span className="ml-3 font-mono text-[11px] tracking-wide text-text-secondary">system-architecture</span>
          <span className="ml-auto flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2 py-1 font-mono text-[10px] text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> operational</span>
        </div>

        <div className="grid grid-cols-[1fr_34px_1fr] items-center gap-y-4 text-center">
          <div className="rounded-xl border border-accent-blue/25 bg-accent-blue/[.08] p-3">
            <p className="font-mono text-[10px] uppercase tracking-[.14em] text-accent-blue">Client</p><p className="mt-1 text-xs font-bold text-text-primary">React interface</p>
          </div>
          <div className="h-px bg-gradient-to-r from-accent-blue/60 to-accent-indigo/60" />
          <div className="rounded-xl border border-accent-indigo/30 bg-accent-indigo/[.1] p-3">
            <p className="font-mono text-[10px] uppercase tracking-[.14em] text-accent-indigo">API layer</p><p className="mt-1 text-xs font-bold text-text-primary">Auth · REST · Jobs</p>
          </div>

          <div className="col-span-3 mx-auto h-5 w-px bg-gradient-to-b from-accent-indigo/60 to-accent-blue/40" />

          <div className="col-span-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[.1] bg-white/[.035] p-4 text-left"><p className="font-mono text-[10px] uppercase tracking-[.14em] text-accent-blue">Data</p><p className="mt-1.5 text-sm font-bold text-text-primary">Postgres + MongoDB</p><p className="mt-1 text-[11px] leading-4 text-text-secondary">Structured data, fast queries, reliable persistence.</p></div>
            <div className="rounded-xl border border-white/[.1] bg-white/[.035] p-4 text-left"><p className="font-mono text-[10px] uppercase tracking-[.14em] text-violet-300">Intelligence</p><p className="mt-1.5 text-sm font-bold text-text-primary">ML & AI services</p><p className="mt-1 text-[11px] leading-4 text-text-secondary">Inference workflows that turn signals into action.</p></div>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-white/[.08] pt-4 font-mono text-[10px] text-text-secondary"><span>BUILD → TEST → SHIP</span><span className="text-accent-blue">backend / ai</span></div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[min(860px,100svh)] items-center overflow-hidden px-5">
      <DottedBackground /><div className="hero-grid absolute inset-0" />
      <div className="absolute left-[5%] top-1/4 h-80 w-80 rounded-full bg-accent-indigo/20 blur-[130px]" />
      <div className="absolute bottom-[8%] right-[3%] h-72 w-72 rounded-full bg-accent-blue/10 blur-[130px]" />
      <div className="relative z-10 site-container grid items-center gap-14 py-24 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
        <div className="text-center lg:text-left">
          <motion.p className="mb-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase section-kicker text-slate-300" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}><span className="h-2 w-2 rounded-full bg-accent-blue" /> Backend engineer · AI builder</motion.p>
          <motion.h1 className="mb-7 text-5xl font-extrabold leading-[1.04] tracking-[-.055em] text-text-primary sm:text-6xl md:text-7xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>Reliable systems.<br /><span className="text-slate-300">Intelligent products</span><span className="text-accent-blue">.</span></motion.h1>
          <motion.p className="mx-auto max-w-xl text-base leading-relaxed text-text-secondary md:text-lg lg:mx-0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>I build dependable APIs, data-driven backends, and AI-powered features that turn complex problems into products people can use.</motion.p>
          <motion.div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-3 lg:justify-start" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.38 }}>{capabilities.map(({ icon: Icon, label }) => <span key={label} className="inline-flex items-center gap-2 text-xs font-semibold text-text-secondary"><Icon className="h-4 w-4 text-accent-blue" />{label}</span>)}</motion.div>
          <motion.div className="mb-10 mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}>
            <Button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} icon={FiArrowDownRight} className="w-full rounded-full px-7 py-3.5 text-base sm:w-auto">View selected work</Button>
            <Button variant="outline" icon={FiDownload} href="/resume.pdf" download className="w-full rounded-full px-7 py-3.5 text-base sm:w-auto">Download résumé</Button>
          </motion.div>
          <div className="flex items-center justify-center gap-8 border-t border-white/[.08] pt-7 sm:gap-12 lg:justify-start">{[["03+", "Internships"], ["06+", "Projects"], ["2026", "Graduate"]].map(([value, label]) => <div key={label} className="flex flex-col"><p className="text-2xl font-extrabold tracking-tight text-text-primary">{value}</p><p className="mt-1 text-[11px] uppercase tracking-wider text-text-secondary">{label}</p></div>)}</div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .25 }} className="hidden lg:block"><ArchitectureVisual /></motion.div>
      </div>
      <ScrollArrow />
    </section>
  );
}
