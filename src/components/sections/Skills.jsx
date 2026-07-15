import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
      staggerChildren: 0.04,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function Skills() {
  const [expandedSkill, setExpandedSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const toggleExpand = (skillName) => {
    if (expandedSkill === skillName) {
      setExpandedSkill(null);
    } else {
      setExpandedSkill(skillName);
    }
  };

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
            Core expertise and technologies I work with daily. Click any card to see details.
          </p>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-5 gap-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skills.map((skill) => {
            const IconComponent = icons[skill.icon];
            const isExpanded = expandedSkill === skill.name;
            const isHovered = hoveredSkill === skill.name;
            const defaultColor = "#B8C7BD";
            const activeColor = skill.color;

            return (
              <motion.div
                layout
                key={skill.name}
                variants={item}
                whileHover={{
                  scale: 1.02,
                  y: -2,
                  borderColor: isExpanded ? "#78A98E" : "rgba(255,255,255,0.18)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4), 0 0 20px rgba(120,169,142,.1)",
                }}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                onClick={() => toggleExpand(skill.name)}
                className={`section-card rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                  isExpanded ? "border-accent-blue/50 ring-1 ring-accent-blue/20" : ""
                }`}
                style={{
                  gridColumn: isExpanded ? "span 2" : "auto",
                  minHeight: isExpanded ? "160px" : "112px",
                }}
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{
                      scale: isHovered || isExpanded ? 1.1 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {IconComponent ? (
                      <IconComponent
                        className="w-7 h-7 drop-shadow-sm transition-colors duration-300"
                        style={{ color: isHovered || isExpanded ? activeColor : defaultColor }}
                      />
                    ) : (
                      <div className="w-7 h-7 rounded bg-surface-alt" />
                    )}
                  </motion.div>
                  <span className="text-text-primary text-xs font-semibold tracking-tight">
                    {skill.name}
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="w-full border-t border-white/[.06] mt-3 pt-3 flex flex-col gap-2 overflow-hidden text-left"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-accent-blue bg-accent-blue/10 px-2 py-0.5 rounded-full border border-accent-blue/20">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {skill.description}
                      </p>
                      {skill.projects && skill.projects.length > 0 && (
                        <div className="flex flex-wrap gap-1 items-center mt-1">
                          <span className="text-[9px] font-mono text-text-muted mr-1">Uses:</span>
                          {skill.projects.map((proj) => (
                            <span
                              key={proj}
                              className="text-[9px] font-medium text-text-secondary bg-white/[0.04] border border-white/[0.08] px-1.5 py-0.5 rounded"
                            >
                              {proj}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
