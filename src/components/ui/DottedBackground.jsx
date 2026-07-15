export default function DottedBackground() {
  return (
    <div
      className="absolute inset-0 z-0 opacity-30"
      aria-hidden="true"
      style={{
        backgroundImage:
          "radial-gradient(circle, #475569 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    />
  );
}
