import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import DottedBackground from "../ui/DottedBackground";
import ScrollArrow from "../ui/ScrollArrow";
import Button from "../ui/Button";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";

const technologies = ["Python", "FastAPI", "LangChain", "PostgreSQL", "Docker"];

function FlowLine({ d, active, reducedMotion, reverse = false }) {
  return (
    <>
      <path d={d} fill="none" stroke="rgba(103,232,249,.16)" strokeWidth="1.35" />
      <motion.path
        d={d}
        fill="none"
        stroke="rgba(103,232,249,.9)"
        strokeWidth="1.35"
        strokeDasharray="3 7"
        strokeLinecap="round"
        animate={active && !reducedMotion ? { strokeDashoffset: reverse ? [0, 32] : [0, -32] } : { strokeDashoffset: 0 }}
        transition={{ duration: 2.3, repeat: Infinity, ease: "linear" }}
      />
    </>
  );
}

function WorkflowCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.35 });
  const reduceMotion = useReducedMotion();

  return (
    <div ref={ref} role="img" aria-label="An API to AI workflow showing a FastAPI service, AI agent, data stores, and a response" className="relative mx-auto w-full max-w-[520px]">
      <div className="absolute -inset-12 rounded-full bg-accent-indigo/[.12] blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-white/[.12] bg-[#0d1625]/90 p-5 shadow-[0_28px_70px_rgba(0,0,0,.36)] backdrop-blur-xl">
        <div className="mb-5 flex items-center gap-2 border-b border-white/[.08] pb-4">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300/60" /><span className="h-2.5 w-2.5 rounded-full bg-amber-200/60" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300/60" />
          <span className="ml-3 font-mono text-[11px] tracking-wide text-text-secondary">ai-request-flow</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2 py-1 font-mono text-[10px] text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />architecture</span>
        </div>

        <div className="relative">
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <FlowLine d="M 25 20 H 75" active={isInView} reducedMotion={reduceMotion} />
            <FlowLine d="M 75 31 V 48 H 25" active={isInView} reducedMotion={reduceMotion} />
            <FlowLine d="M 25 59 V 76 H 75" active={isInView} reducedMotion={reduceMotion} reverse />
          </svg>
          <div className="relative grid grid-cols-2 gap-x-11 gap-y-12">
            <div className="rounded-xl border border-accent-blue/25 bg-accent-blue/[.08] px-3 py-3 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-accent-blue">Input</p><p className="mt-1 text-xs font-bold text-text-primary">Client request</p>
            </div>
            <div className="rounded-xl border border-accent-indigo/35 bg-accent-indigo/[.11] px-3 py-3 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-violet-300">API</p><p className="mt-1 text-xs font-bold text-text-primary">FastAPI service</p>
            </div>
            <div className="rounded-xl border border-white/[.1] bg-white/[.035] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-accent-blue">Data layer</p><p className="mt-1.5 text-sm font-bold text-text-primary">PostgreSQL</p><p className="mt-1 text-[11px] leading-4 text-text-secondary">Structured data, caching, and persistence.</p>
            </div>
            <div className="rounded-xl border border-violet-300/[.18] bg-violet-300/[.045] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-violet-300">AI workflow</p><p className="mt-1.5 text-sm font-bold text-text-primary">LLM + LangChain</p><p className="mt-1 text-[11px] leading-4 text-text-secondary">Tools, retrieval, and intelligent automation.</p>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-white/[.08] pt-4 font-mono text-[10px] text-text-secondary">
          <span>validate → process → respond<span className={isInView && !reduceMotion ? "ml-1 inline-block animate-pulse text-accent-blue" : "ml-1 inline-block text-accent-blue"}>▋</span></span><span className="text-accent-blue">API / AI</span>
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
    <h1 aria-label={headlineLines.join(" ")} className="mb-5 min-h-[2.06em] text-5xl font-extrabold leading-[1.03] tracking-[-.055em] text-text-primary sm:text-[3.35rem] xl:text-[3.7rem]">
      {headlineLines.map((line, index) => {
        const visibleCharacters = Math.max(0, Math.min(line.length, charactersShown - consumedCharacters));
        const isTypingThisLine = charactersShown >= consumedCharacters && charactersShown < consumedCharacters + line.length;
        consumedCharacters += line.length;
        return (
          <span key={line} aria-hidden="true" className={index === 0 ? "block" : "block text-slate-300"}>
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
          <motion.p className="mb-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase section-kicker text-slate-300" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}><span className="h-2 w-2 rounded-full bg-accent-blue" /> Backend engineer · AIML developer</motion.p>
          <TypewriterHeading />
          <motion.p className="mx-auto max-w-[510px] text-base leading-relaxed text-text-secondary md:text-[17px] lg:mx-0" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>I design APIs, AI workflows, and data systems that turn complex requirements into dependable software.</motion.p>
          <motion.div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.5 }}>
            {technologies.map((technology) => <span key={technology} className="rounded-full border border-white/[.11] bg-white/[.035] px-3 py-1.5 font-mono text-[11px] text-slate-300">{technology}</span>)}
          </motion.div>
          <motion.div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.58 }}>
            <Button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} icon={FiArrowDownRight} className="w-full rounded-full px-6 py-3 text-sm sm:w-auto">Explore engineering work</Button>
            <Button variant="outline" icon={FiDownload} href="/resume.pdf" download className="w-full rounded-full px-6 py-3 text-sm sm:w-auto">Download résumé</Button>
          </motion.div>
          <motion.div className="mt-8 flex items-center justify-center gap-8 border-t border-white/[.08] pt-5 sm:gap-12 lg:justify-start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, delay: 0.7 }}>
            {["06+|Projects built", "03|Internships", "2026|B.Tech graduate"].map((item) => {
              const [value, label] = item.split("|");
              return <div key={label}><p className="text-xl font-extrabold tracking-tight text-text-primary">{value}</p><p className="mt-1 text-[10px] font-semibold uppercase tracking-[.1em] text-text-secondary">{label}</p></div>;
            })}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .96, x: 16 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .65, delay: .18 }} className="hidden lg:block"><WorkflowCard /></motion.div>
      </div>
      <ScrollArrow />
    </section>
  );
}
