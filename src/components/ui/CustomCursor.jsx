import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Primary cursor — very tight spring for near-instant response
  const springX = useSpring(cursorX, { stiffness: 900, damping: 45, mass: 0.3 });
  const springY = useSpring(cursorY, { stiffness: 900, damping: 45, mass: 0.3 });

  // Trailing dot — lazy, lags behind for depth
  const trailX = useSpring(cursorX, { stiffness: 140, damping: 20, mass: 0.6 });
  const trailY = useSpring(cursorY, { stiffness: 140, damping: 20, mass: 0.6 });

  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);
  const rafId = useRef(null);

  useEffect(() => {
    // Hide the native OS cursor globally
    document.body.style.cursor = "none";

    const onMove = (e) => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      });
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    const onOver = (e) => {
      const el = e.target.closest(
        "a, button, [role='button'], input, textarea, select, label, [data-hover]"
      );
      setHovering(!!el);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mouseover", onOver);

    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseover", onOver);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [cursorX, cursorY]);

  const scale = clicking ? 0.75 : hovering ? 1.45 : 1;
  const opacity = hovering ? 0.7 : 1;

  return (
    <>
      {/* ── Trailing dot ── */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 99998,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.35)",
          backdropFilter: "blur(2px)",
        }}
      />

      {/* ── Main triangular cursor ── */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: springX,
          y: springY,
          translateX: "-38%",
          translateY: "-10%",
          pointerEvents: "none",
          zIndex: 99999,
          scale,
          opacity,
        }}
        transition={{ scale: { type: "spring", stiffness: 400, damping: 28 } }}
      >
        {/* SVG triangle — matches the image: hollow with white stroke */}
        <svg
          width="28"
          height="32"
          viewBox="0 0 28 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "drop-shadow(0 0 6px rgba(255,255,255,0.45))" }}
        >
          {/* Filled dark body */}
          <path
            d="M3 2 L25 14 L14 28 Z"
            fill="rgba(10,10,14,0.88)"
          />
          {/* White outline stroke */}
          <path
            d="M3 2 L25 14 L14 28 Z"
            stroke="white"
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </>
  );
}
