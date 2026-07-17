import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiBriefcase, FiBookOpen, FiChevronDown } from "react-icons/fi";

const iconColorMap = {
  accentBlue: "#78A98E",
  accentIndigo: "#78A98E",
  accentAmber: "#B7C1BA",
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const lineVariants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: {
      duration: 1.5,
      ease: [0.43, 0.13, 0.23, 0.96],
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function Timeline({ title, subtitle, items }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section
      id={title.toLowerCase().includes("experience") ? "experience" : "education"}
      className="section-space px-5 section-glow"
    >
      <div className="site-container--narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="section-heading text-center flex flex-col items-center justify-center mx-auto"
        >
          <p className="text-accent-blue font-mono text-xs uppercase section-kicker mb-4">
            {title.toLowerCase().includes("experience") ? "04" : "05"} / Journey
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary mb-3">
            {title}
          </h2>
          <p className="text-text-secondary text-center">{subtitle}</p>
        </motion.div>

        {/* Timeline container with synchronized animation parent */}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Animated Vertical Line - starts at first icon and ends at last icon */}
          <motion.div
            className="timeline-line"
            variants={lineVariants}
            style={{ originY: 0 }}
          />

          <div className="flex flex-col gap-10 md:gap-12">
            {items.map((entry, index) => {
              const dotColor = iconColorMap[entry.iconColor] || "#78A98E";
              const IconComponent = title.toLowerCase().includes("experience") ? FiBriefcase : FiBookOpen;
              const isExpanded = expandedIndex === index;

              return (
                <motion.div
                  key={index}
                  className="relative"
                  variants={itemVariants}
                >
                  {/* Rounded-Square Icon Box centered on the vertical line */}
                  <motion.div
                    className="timeline-icon-box rounded-xl flex items-center justify-center border bg-bg shadow-lg cursor-pointer"
                    style={{ borderColor: dotColor, color: dotColor }}
                    whileHover={{ scale: 1.08 }}
                    onClick={() => toggleExpand(index)}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  >
                    <IconComponent className="w-5 h-5" />
                  </motion.div>

                  <motion.div
                    layout="position"
                    className={`timeline-card section-card rounded-2xl p-5 md:p-7 min-h-[170px] transition-all duration-300 cursor-pointer ${
                      isExpanded ? "border-accent-blue/40 shadow-[0_15px_30px_rgba(0,0,0,0.35)]" : ""
                    }`}
                    whileHover={{ y: -2 }}
                    onClick={() => toggleExpand(index)}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-lg md:text-xl font-extrabold text-text-primary mb-2 tracking-tight">
                          {entry.role}
                        </h3>
                        <p className="text-text-primary font-semibold text-sm">
                          {entry.company}
                        </p>
                        {entry.tags && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {entry.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-accent-blue/10 text-accent-blue border border-accent-blue/20 tracking-wide"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col items-start sm:items-end gap-1 shrink-0 text-left sm:text-right">
                        <span className="text-text-secondary text-xs font-medium">
                          {entry.date}
                        </span>
                        <span className="text-text-secondary text-xs">
                          {entry.location}
                        </span>
                        {entry.mode && (
                          <span className="inline-block mt-2 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
                            {entry.mode}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-text-secondary text-sm md:text-[14px] leading-relaxed">
                      {entry.description}
                    </p>

                    {entry.details && (
                      <div className="mt-4 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleExpand(index);
                          }}
                          className="flex items-center gap-1.5 text-xs font-bold text-accent-blue hover:text-text-primary transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? "Hide details" : "View details"}</span>
                          <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <FiChevronDown className="w-3.5 h-3.5" />
                          </motion.div>
                        </button>
                      </div>
                    )}

                    <AnimatePresence initial={false}>
                      {isExpanded && entry.details && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-4 border-t border-white/[.06] pt-4 flex flex-col gap-2.5 list-disc pl-4 text-xs text-text-secondary leading-relaxed">
                            {entry.details.map((detail, dIdx) => (
                              <li key={dIdx} className="marker:text-accent-blue">
                                {detail}
                              </li>
                            ))}
                          </ul>
                          {entry.technologies && (
                            <div className="mt-4 pt-3 border-t border-white/[.06]">
                              <p className="text-[9px] font-mono uppercase tracking-widest text-text-muted mb-2">Technologies</p>
                              <div className="flex flex-wrap gap-1.5">
                                {entry.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="text-[10px] font-medium px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-text-secondary"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
