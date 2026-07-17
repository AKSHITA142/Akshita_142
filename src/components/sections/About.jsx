import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="section-space px-5 section-glow">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="section-heading text-center flex flex-col items-center justify-center mx-auto"
        >
          <p className="text-accent-blue font-mono text-xs uppercase section-kicker mb-4">01 / About</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary mb-3">A builder with a <span className="text-accent-blue">product mindset.</span></h2>
          <p className="text-text-secondary max-w-xl mx-auto text-base md:text-lg">
            A snapshot of who I am and what I bring to the table.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-10 max-w-4xl space-y-10 text-text-secondary leading-10 text-[22px]"
        >
          <p>
            I'm a <strong>Backend & AI Engineer</strong> who enjoys transforming complex ideas into scalable, production-ready software. My expertise lies in designing high-performance backend systems, architecting intelligent AI workflows, and building automation solutions that solve real-world problems.
          </p>
          <p>
            With a strong foundation in <strong>Data Structures & Algorithms</strong>, I focus on writing efficient, maintainable code while designing systems that remain reliable as they scale. I'm passionate about integrating modern AI technologies—including LLMs, AI agents, retrieval pipelines, and workflow orchestration—into backend architectures to create software that is not only functional but genuinely intelligent.
          </p>
          <p>
            I believe great engineering happens where clean architecture, algorithmic thinking, and practical AI come together.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
