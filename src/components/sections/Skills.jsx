import { motion } from "framer-motion";
import * as SiIcons from "react-icons/si";
import { skills } from "../../data/skills";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Skills() {
  return (
    <section id="skills" className="section-space px-5 section-glow">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="section-heading text-center flex flex-col items-center justify-center mx-auto"
        >
          <p className="text-accent-blue font-mono text-xs uppercase section-kicker mb-4">02 / Toolkit</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-accent-amber mb-3">Tools that bring <span className="text-text-primary">ideas to life.</span></h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            Core expertise and technologies I work with daily.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skills.map((skill) => {
            const IconComponent = SiIcons[skill.icon];
            return (
              <motion.div
                key={skill.name}
                variants={item}
                whileHover={{
                  y: -4,
                  borderColor: "rgba(79, 70, 229, 1)",
                  boxShadow: "0 0 20px rgba(79, 70, 229, 0.25)",
                }}
                className="aspect-square bg-bg/40 border border-border rounded-xl p-3 flex flex-col items-center justify-center gap-2 transition-all duration-300 cursor-default"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {IconComponent ? (
                    <IconComponent className="w-7 h-7 text-accent-blue/80" />
                  ) : (
                    <div className="w-8 h-8 rounded bg-surface-alt" />
                  )}
                </motion.div>
                <span className="text-text-primary text-xs font-medium text-center">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
