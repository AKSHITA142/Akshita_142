import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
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
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-accent-amber mb-3">Always <span className="text-text-primary">learning.</span></h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            Professional achievements and completed courses.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {certifications.map((cert) => (
            <motion.div key={cert.title} variants={item}>
              <Card className="flex flex-col items-center text-center h-full p-8 md:p-10 min-h-[320px] justify-between">
                <div className="flex flex-col items-center w-full">
                  <span className="text-text-secondary text-xs mb-3">
                    {cert.date}
                  </span>

                  <h3 className="text-xl font-extrabold text-text-primary mb-2 tracking-tight">
                    {cert.title}
                  </h3>

                  <p className="text-accent-blue text-sm font-bold mb-4">
                    {cert.platform}
                  </p>

                  <p className="text-text-secondary text-sm leading-relaxed mb-6">
                    {cert.description}
                  </p>
                </div>

                <div className="w-full">
                  <Button
                    variant="outline"
                    href={cert.certUrl}
                    icon={FiExternalLink}
                    fullWidth
                    className="text-xs"
                  >
                    View Certificate
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
