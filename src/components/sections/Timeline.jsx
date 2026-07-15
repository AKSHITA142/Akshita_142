import { motion } from "framer-motion";
import { FiBriefcase, FiBookOpen } from "react-icons/fi";

const iconColorMap = {
  accentBlue: "#3B82F6",
  accentIndigo: "#4F46E5",
  accentAmber: "#F5A623",
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.5,
    },
  },
};

const lineVariants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: {
      duration: 1.8,
      ease: [0.43, 0.13, 0.23, 0.96],
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};


export default function Timeline({ title, subtitle, items }) {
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
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-accent-amber mb-3">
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

          <div className="flex flex-col gap-16">
            {items.map((entry, index) => {
              const dotColor = iconColorMap[entry.iconColor] || "#4F46E5";
              const IconComponent = title.toLowerCase().includes("experience") ? FiBriefcase : FiBookOpen;

              return (
                <motion.div
                  key={index}
                  className="relative"
                  variants={itemVariants}
                >
                  {/* Rounded-Square Icon Box centered on the vertical line */}
                  <motion.div
                    className="timeline-icon-box rounded-xl flex items-center justify-center border-2 bg-[#0b1018] shadow-lg cursor-pointer"
                    style={{ borderColor: dotColor, color: dotColor }}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  >
                    <IconComponent className="w-5 h-5" />
                  </motion.div>

                  <motion.div
                    className="timeline-card bg-surface border border-border rounded-2xl p-6 md:p-8 min-h-[170px] transition-all duration-300 hover:border-accent-indigo/50 hover:shadow-[0_18px_45px_rgba(0,0,0,.16)]"
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                      <div>
                        <h3 className="text-lg md:text-xl font-extrabold text-[#ef4444] mb-2 tracking-tight">
                          {entry.role}
                        </h3>
                        <p className="text-text-primary font-semibold text-sm">
                          {entry.company}
                        </p>
                      </div>

                      <div className="flex flex-col items-start sm:items-end gap-1 shrink-0 text-right">
                        <span className="text-text-secondary text-xs font-medium">
                          {entry.date}
                        </span>
                        <span className="text-text-secondary text-xs">
                          {entry.location}
                        </span>
                        {entry.mode && (
                          <span className="inline-block mt-2 px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-red-950/20 text-[#ef4444] border border-[#ef4444]/20">
                            {entry.mode}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-text-secondary text-sm md:text-[14px] leading-relaxed">
                      {entry.description}
                    </p>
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

