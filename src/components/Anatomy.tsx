import { Biscuit, Chicken, CowboyCandy, Eggs, Gravy, Potatoes } from "./art";

const layers = [
  { name: "Cowboy candy", note: "sweet, sticky, spicy jalapeños", y: 78, label: 52, el: <CowboyCandy /> },
  { name: "Hot honey chicken", note: "hand-breaded and fried", y: 184, label: 148, el: <Chicken /> },
  { name: "Sausage gravy", note: "made from scratch", y: 276, label: 246, el: <Gravy /> },
  { name: "Two scrambled eggs", note: "soft and fluffy", y: 374, label: 346, el: <Eggs /> },
  { name: "Garlic cheese potatoes", note: "a whole layer of them", y: 482, label: 448, el: <Potatoes /> },
  { name: "Cheddar jalapeño biscuit", note: "holding it all together", y: 586, label: 550, el: <Biscuit /> },
];

/** Exploded view of the best seller. Labels are real text, so they scale and are read aloud. */
export default function Anatomy() {
  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      <svg viewBox="-150 0 680 610" className="block w-full max-sm:hidden" aria-hidden="true">
        {layers.map((l) => (
          <g key={l.name}>
            <path d={`M140 ${l.label}H226`} stroke="#FFFEFA" strokeWidth="2.5" strokeDasharray="1 8" strokeLinecap="round" />
            <g transform={`translate(0 ${l.y})`}>{l.el}</g>
          </g>
        ))}
      </svg>
      <svg viewBox="-150 0 300 610" className="block w-[46%] sm:hidden" aria-hidden="true">
        {layers.map((l) => (
          <g key={l.name} transform={`translate(0 ${l.y})`}>{l.el}</g>
        ))}
      </svg>
      <ol className="absolute inset-y-0 left-[50%] right-0 sm:left-[57%]">
        {layers.map((l) => (
          <li key={l.name} className="absolute -translate-y-1/2" style={{ top: `${(l.label / 610) * 100}%` }}>
            <span className="block font-display text-[17px] leading-tight sm:whitespace-nowrap sm:text-[1.35rem]">{l.name}</span>
            <span className="text-base leading-snug max-sm:hidden sm:block">{l.note}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
