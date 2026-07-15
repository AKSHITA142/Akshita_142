import { motion } from "framer-motion";

export default function Card({ children, className = "", hover = true, ...rest }) {
  return (
    <motion.div
      className={`section-card rounded-2xl p-6 transition-all duration-300 ${
        hover ? "hover:-translate-y-1" : ""
      } ${className}`}
      whileHover={hover ? { y: -4 } : undefined}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
