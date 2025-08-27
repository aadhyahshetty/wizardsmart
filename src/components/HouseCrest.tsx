import { useHouse } from '../context/HouseContext';

const crestEmoji: Record<string, string> = {
  Gryffindor: "🦁",
  Slytherin: "🐍",
  Ravenclaw: "🦅",
  Hufflepuff: "🦡"
};

export default function HouseCrest() {
  const { house, setHouse } = useHouse();
  if (!house) return null;

  return (
    <button
      onClick={() => setHouse(null)}
      title="Re-sort"
      className="fixed top-3 left-3 z-50 text-3xl md:text-4xl hover:scale-110 transition"
      aria-label="Re-sort"
    >
      <span>{crestEmoji[house] ?? "✨"}</span>
    </button>
  );
}
