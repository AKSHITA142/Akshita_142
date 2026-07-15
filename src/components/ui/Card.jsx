import { motion } from "framer-motion";

export default function Card({ children, className = "", hover = true, ...rest }) {
  return (
    <motion.div
      className={`bg-surface/80 border border-border rounded-2xl p-6 transition-all duration-300 ${
        hover ? "hover:border-accent-indigo/70 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.22)]" : ""
      } ${className}`}
      whileHover={hover ? { y: -4 } : undefined}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
