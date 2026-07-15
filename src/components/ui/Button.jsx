import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-accent-indigo text-white shadow-[0_12px_30px_rgba(139,92,246,0.22)] hover:bg-[#9b6df7] hover:shadow-[0_16px_36px_rgba(139,92,246,0.32)]",
  outline:
    "border border-border bg-surface/50 text-text-primary hover:border-accent-blue/60 hover:bg-accent-blue/5",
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
    "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer";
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
      whileTap={{ scale: 0.97 }}
      {...rest}
    >
      {inner}
    </motion.button>
  );
}
