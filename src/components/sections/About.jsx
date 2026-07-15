import { motion } from "framer-motion";
import Card from "../ui/Card";
import { FiBriefcase, FiCode, FiAward } from "react-icons/fi";

const stats = [
  { icon: FiBriefcase, label: "Internships", value: "3+" },
  { icon: FiCode, label: "Projects Shipped", value: "5+" },
  { icon: FiAward, label: "B.Tech CSE", value: "'26" },
];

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
          <p className="text-text-secondary max-w-xl mx-auto">
            A snapshot of who I am and what I bring to the table.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_.8fr] gap-10 lg:gap-16 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-text-secondary leading-8 mb-5 text-[15px] max-w-2xl">
              I&apos;m a Computer Science and Engineering student at GIET University, graduating
              in 2026, with a strong foundation in full-stack web development and a
              growing focus on AI/ML systems. I thrive at the intersection of
              building robust backends and applying machine learning to real-world
              problems.
            </p>
            <p className="text-text-secondary leading-8 mb-5 text-[15px] max-w-2xl">
              With hands-on internship experience at Tata Steel and multiple
              startups, I&apos;ve worked across the stack — from React frontends and
              Node.js APIs to Django backends and TensorFlow models. I believe in
              writing clean, maintainable code and shipping products that make a
              difference.
            </p>
            <p className="text-text-secondary leading-8 text-[15px] max-w-2xl">
              Outside of code, I&apos;m an avid LeetCode practitioner and daily GitHub
              contributor, constantly sharpening my DSA skills and exploring new
              technologies.
            </p>
          </motion.div>

          {/* Stat Cards */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {stats.map((stat) => (
              <Card key={stat.label} className="flex items-center gap-4 p-5">
                <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 flex items-center justify-center shrink-0 border border-accent-indigo/15">
                  <stat.icon className="w-5 h-5 text-accent-blue" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-text-primary">
                    {stat.value}
                  </p>
                  <p className="text-text-secondary text-sm">{stat.label}</p>
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
