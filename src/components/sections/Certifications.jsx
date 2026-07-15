import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiChevronDown } from "react-icons/fi";
import { certifications } from "../../data/certifications";
import Card from "../ui/Card";
import Button from "../ui/Button";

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

export default function Certifications() {
  const [expandedCert, setExpandedCert] = useState(null);

  const toggleExpand = (title) => {
    setExpandedCert(expandedCert === title ? null : title);
  };

  return (
    <section id="certifications" className="section-space px-5 section-glow">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="section-heading text-center flex flex-col items-center justify-center mx-auto"
        >
          <p className="text-accent-blue font-mono text-xs uppercase section-kicker mb-4">06 / Credentials</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary mb-3">Always <span className="text-accent-blue">learning.</span></h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            Professional achievements and completed courses. Click any card to see details.
          </p>
        </motion.div>

        <motion.div
          layout="position"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {certifications.map((cert) => {
            const isExpanded = expandedCert === cert.title;

            return (
              <motion.div key={cert.title} variants={item} layout="position">
                <Card
                  hover={!isExpanded}
                  onClick={() => toggleExpand(cert.title)}
                  className={`flex flex-col items-start text-left h-full p-7 min-h-[300px] justify-between cursor-pointer transition-all duration-350 ${
                    isExpanded ? "border-accent-blue/45 shadow-[0_15px_30px_rgba(0,0,0,0.35)]" : ""
                  }`}
                >
                  <div className="flex flex-col items-start w-full">
                    <span className="mb-4 rounded-full border border-border bg-bg/40 px-2.5 py-1 text-[11px] text-text-secondary">
                      {cert.date}
                    </span>

                    <h3 className="text-xl font-extrabold text-text-primary mb-2 tracking-tight">
                      {cert.title}
                    </h3>

                    <p className="text-accent-blue text-sm font-bold mb-3">
                      {cert.platform}
                    </p>

                    <p className="text-text-secondary text-sm leading-relaxed">
                      {cert.description}
                    </p>

                    {cert.skills && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleExpand(cert.title);
                        }}
                        className="mt-4 flex items-center gap-1.5 text-xs font-bold text-accent-blue hover:text-text-primary transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? "Hide details" : "More details"}</span>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <FiChevronDown className="w-3.5 h-3.5" />
                        </motion.div>
                      </button>
                    )}

                    <AnimatePresence initial={false}>
                      {isExpanded && cert.skills && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden w-full border-t border-white/[.06] mt-4 pt-4 text-xs text-text-secondary flex flex-col gap-3"
                        >
                          <div>
                            <p className="font-bold text-text-primary mb-1">Key Focus:</p>
                            <p className="leading-relaxed">{cert.highlights}</p>
                          </div>
                          <div>
                            <p className="font-bold text-text-primary mb-1.5">Skills Gained:</p>
                            <div className="flex flex-wrap gap-1.5">
                              {cert.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="text-[10px] bg-white/[0.04] border border-white/[0.08] text-text-secondary px-2 py-0.5 rounded"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="w-full mt-6">
                    <Button
                      variant="outline"
                      href={cert.certUrl}
                      icon={FiExternalLink}
                      fullWidth
                      className="text-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Certificate
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
