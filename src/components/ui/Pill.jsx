const colorMap = {
  blue: "bg-tag-blue-bg/70 border-tag-blue-text/15 text-tag-blue-text",
  teal: "bg-tag-teal-bg/70 border-tag-teal-text/15 text-tag-teal-text",
  purple: "bg-tag-purple-bg/70 border-tag-purple-text/15 text-tag-purple-text",
};

const colorCycle = ["blue", "teal", "purple"];

export default function Pill({ children, color, index = 0 }) {
  const resolved = color || colorCycle[index % colorCycle.length];
  return (
    <span
      className={`inline-block rounded-md border px-2.5 py-1 text-[11px] font-semibold ${colorMap[resolved]}`}
    >
      {children}
    </span>
  );
}
