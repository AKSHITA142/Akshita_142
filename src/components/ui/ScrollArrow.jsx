import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollArrow() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 100], [1, 0]);

  const handleClick = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.button
      onClick={handleClick}
      className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-lg p-2 text-text-primary transition-colors hover:bg-white/[.06] focus-visible:outline-none"
      style={{ opacity }}
      aria-label="Scroll to About section"
    >
      <motion.svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="transparent"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <polyline points="6 9 12 15 18 9" />
      </motion.svg>
    </motion.button>
  );
}
