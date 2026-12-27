export default function Tags({ items }) {
  if (!items.length) return null;
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}
