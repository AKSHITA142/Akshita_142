import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-[#7fb89b] text-[#090b0b] shadow-[0_12px_28px_rgba(127,184,155,.18)] hover:bg-[#8cc5a7] hover:shadow-[0_16px_32px_rgba(127,184,155,.24)]",
  outline:
    "border border-border/90 bg-white/[.025] text-text-primary hover:border-accent-blue/55 hover:bg-accent-blue/[.06]",
  ghost:
    "text-text-secondary hover:text-text-primary hover:bg-surface-alt",
};

export default function Button({
  children,
  variant = "primary",
  href,
  download,
  onClick,
  type = "button",
  className = "",
  fullWidth = false,
  icon: Icon,
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-bold text-sm transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-60";
  const widthClass = fullWidth ? "w-full" : "";
  const classes = `${base} ${variants[variant]} ${widthClass} ${className}`;

  const inner = (
    <>
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        className={classes}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      {...rest}
    >
      {inner}
    </motion.button>
  );
}
