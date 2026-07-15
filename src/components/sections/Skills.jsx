import { motion } from "framer-motion";
import {
  SiCplusplus, SiPython, SiOpenjdk, SiJavascript, SiHtml5, SiCss,
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiDjango, SiTailwindcss,
  SiTensorflow, SiMongodb, SiMysql, SiPostgresql, SiGit, SiGithub,
  SiPostman, SiVercel,
} from "react-icons/si";
import { skills } from "../../data/skills";

const icons = {
  SiCplusplus, SiPython, SiOpenjdk, SiJavascript, SiHtml5, SiCss,
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiDjango, SiTailwindcss,
  SiTensorflow, SiMongodb, SiMysql, SiPostgresql, SiGit, SiGithub,
  SiPostman, SiVercel,
};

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
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary mb-3">Tools that bring <span className="text-accent-blue">ideas to life.</span></h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            Core expertise and technologies I work with daily.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-5 gap-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skills.map((skill) => {
            const IconComponent = icons[skill.icon];
            const engineeringColor = "#B8C7BD";
            return (
              <motion.div
                key={skill.name}
                variants={item}
                whileHover={{
                  y: -4,
                  borderColor: "#78A98E",
                  boxShadow: "0 0 22px rgba(120,169,142,.14)",
                }}
                className="section-card min-h-28 rounded-xl p-3 flex flex-col items-center justify-center gap-2 transition-all duration-300 cursor-default"
              >
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {IconComponent ? (
                    <IconComponent
                      className="w-7 h-7 drop-shadow-sm"
                      style={{ color: engineeringColor }}
                    />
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
