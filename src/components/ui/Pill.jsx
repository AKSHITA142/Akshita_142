const colorMap = {
  blue: "bg-tag-blue-bg border-tag-blue-text/20 text-[#a7afc0]",
  teal: "bg-tag-teal-bg border-tag-teal-text/20 text-[#a7afc0]",
  purple: "bg-tag-purple-bg border-tag-purple-text/20 text-[#a7afc0]",
};

const colorCycle = ["blue", "teal", "purple"];

export default function Pill({ children, color, index = 0 }) {
  const resolved = color || colorCycle[index % colorCycle.length];
  return (
    <span
      className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold border ${colorMap[resolved]}`}
    >
      {children}
    </span>
  );
}
