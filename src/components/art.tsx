/**
 * Hand-built SVG illustrations. Everything is drawn from a few shared helpers and
 * deterministic, so it renders on the server with no client JavaScript.
 */
type Pt = [number, number];
const n = (v: number) => Math.round(v * 10) / 10;

/** Small seeded random, so a shape looks organic but never changes between renders. */
function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

/** Smooth closed curve through points. */
function smooth(p: Pt[]) {
  const L = p.length;
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < L; i++) {
    const [a, b, c, e] = [p[(i - 1 + L) % L], p[i], p[(i + 1) % L], p[(i + 2) % L]];
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
  }
  return d + "Z";
}

/** Lumpy ellipse. */
function lump(cx: number, cy: number, rx: number, ry: number, k: number, amt: number, seed: number) {
  const r = rng(seed);
  const pts: Pt[] = [];
  for (let i = 0; i < k; i++) {
    const t = (i / k) * Math.PI * 2;
    const m = 1 + (r() - 0.5) * amt;
    pts.push([cx + Math.cos(t) * rx * m, cy + Math.sin(t) * ry * m]);
  }
  return smooth(pts);
}

/* ---------- The cinnamon bun ---------- */

/** A roll of dough: spirals out, then hugs the rim for the last turn. */
function roll(maxR: number, turns: number) {
  let d = "";
  for (let t = 0; t <= turns * Math.PI * 2; t += 0.07) {
    const r = Math.min(maxR, 5 + (t / (Math.PI * 2)) * 41);
    d += `${d ? "L" : "M"}${n(Math.cos(t + 0.6) * r)} ${n(Math.sin(t + 0.6) * r)}`;
  }
  return d;
}
const DOUGH = roll(174, 5.1);
const GROOVE = roll(174, 2.72);
/** Glaze running over the edge: [angle in degrees, length, half width in degrees] */
const DRIPS = [[-168, 44, 11], [-128, 20, 13], [-92, 52, 10], [-52, 24, 14], [-14, 48, 11], [24, 18, 12], [58, 50, 10], [98, 26, 13], [136, 54, 11], [165, 12, 9]];
const GLAZE = smooth(
  Array.from({ length: 120 }, (_, i): Pt => {
    const deg = i * 3 - 180;
    const r = DRIPS.reduce((sum, [at, len, w]) => {
      const off = Math.abs(((deg - at + 540) % 360) - 180) / w;
      return sum + len * Math.exp(-Math.pow(off, 2.6));
    }, 122 + 4 * Math.sin((deg * Math.PI) / 90));
    return [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
  })
);

export function CinnamonBun({ className, id = "bun" }: { className?: string; id?: string }) {
  return (
    <svg viewBox="-210 -210 420 420" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-d`} gradientUnits="userSpaceOnUse" cx="-60" cy="-80" r="290">
          <stop offset="0" stopColor="#FFC873" />
          <stop offset=".55" stopColor="#EE9A3F" />
          <stop offset="1" stopColor="#C8661F" />
        </radialGradient>
      </defs>
      <circle r="196" fill="#A9521A" />
      <circle r="176" fill="#6E2A0E" />
      <path d={DOUGH} fill="none" stroke={`url(#${id}-d)`} strokeWidth="33" strokeLinecap="round" />
      <path d={DOUGH} fill="none" stroke="#FFE0A3" strokeOpacity=".6" strokeWidth="7" strokeLinecap="round" transform="translate(-4 -6)" />
      <path d={GLAZE} fill="#5A210A" opacity=".4" transform="translate(4 9)" />
      <path d={GLAZE} fill="#F0D5A4" />
      <path d={GLAZE} fill="#FFFAEE" transform="translate(-2 -4) scale(.975)" />
      {/* The swirl showing through: a caramel groove with a lit edge. */}
      <g fill="none" strokeLinecap="round" transform="rotate(178)">
        <path d={GROOVE} stroke="#C98A45" strokeWidth="9" />
        <path d={GROOVE} stroke="#F0D5A4" strokeWidth="4" transform="translate(4 5)" />
      </g>
    </svg>
  );
}

/* ---------- Food layers. Each is centred on x=0 with its base near y=0. ---------- */

const specks = (seed: number, count: number, w: number, y0: number, y1: number) => {
  const r = rng(seed);
  return Array.from({ length: count }, (_, i) => ({
    i,
    x: n((r() - 0.5) * w),
    y: n(y0 + r() * (y1 - y0)),
    a: n(r() * 180),
    s: r(),
  }));
};

export function Biscuit() {
  return (
    <g>
      <path d="M-128 -8C-134 -34 -128 -58 -108 -64C-70 -74 68 -75 108 -64C130 -57 134 -32 127 -8C122 6 -122 6 -128 -8Z" fill="#E59A3C" />
      <path d="M-124 -44C-118 -62 -104 -65 -70 -68C-20 -72 60 -71 104 -64C116 -60 122 -54 125 -44C80 -52 -70 -54 -124 -44Z" fill="#F7BE62" />
      <path d="M-129 -26C-80 -18 -30 -32 20 -24C60 -18 100 -28 129 -24" fill="none" stroke="#B86A1E" strokeWidth="5" strokeLinecap="round" />
      <path d="M-100 -11C-50 -5 40 -14 104 -9" fill="none" stroke="#C97B27" strokeWidth="4" strokeLinecap="round" />
      {specks(4, 22, 220, -58, -8).map((s) => (
        <rect key={s.i} x={s.x} y={s.y} width="10" height="5" rx="2.5" fill={s.s > 0.5 ? "#4E8F2C" : "#FF8A2B"} transform={`rotate(${s.a} ${s.x} ${s.y})`} />
      ))}
    </g>
  );
}

export function Potatoes() {
  const xs = [-112, -84, -50, -20, 14, 46, 80, 106, -96, -62, -30, 4, 36, 68, 94];
  return (
    <g>
      {xs.map((x, i) => {
        const top = i > 7;
        const y = top ? -46 : -20;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${((i * 37) % 50) - 25})`}>
            <rect x="-20" y="-17" width="40" height="34" rx="8" fill="#D98A2B" />
            <rect x="-20" y="-17" width="40" height="22" rx="8" fill="#FFCF5E" />
            <path d="M-12 -9H4" stroke="#FFE9A8" strokeWidth="5" strokeLinecap="round" />
          </g>
        );
      })}
      <path d="M-98 -44C-70 -60 -50 -40 -30 -54C-10 -66 20 -44 46 -56C66 -62 84 -50 98 -42C92 -32 78 -36 74 -22C70 -12 58 -16 58 -30C40 -38 20 -28 10 -32C4 -12 -12 -14 -12 -32C-34 -36 -50 -26 -60 -32C-66 -18 -80 -22 -78 -34Z" fill="#FF9F2E" />
      {specks(9, 12, 180, -62, -10).map((s) => (
        <rect key={s.i} x={s.x} y={s.y} width="8" height="3.5" rx="1.7" fill="#3F8A2A" transform={`rotate(${s.a} ${s.x} ${s.y})`} />
      ))}
    </g>
  );
}

export function Eggs() {
  return (
    <g>
      <path d={lump(0, -24, 128, 27, 17, 0.26, 3)} fill="#F2A91E" />
      <path d={lump(-3, -30, 124, 24, 16, 0.3, 8)} fill="#FFD63F" />
      {[-92, -52, -10, 34, 78].map((x, i) => (
        <path key={x} d={`M${x - 18} ${-30 + (i % 2) * 6}C${x - 8} ${-46 + (i % 2) * 6} ${x + 14} ${-44 + (i % 2) * 6} ${x + 18} ${-28 + (i % 2) * 6}`} fill="none" stroke="#FFF0A0" strokeWidth="7" strokeLinecap="round" />
      ))}
    </g>
  );
}

export function Gravy() {
  return (
    <g>
      <path d="M-134 -18C-130 -44 -70 -54 0 -54C70 -54 130 -44 134 -18C136 -4 124 2 118 -8C112 -14 106 -8 106 6C106 24 84 26 82 6C80 -6 66 -6 62 4C58 12 44 12 42 0C38 -8 24 -6 22 8C22 34 -6 36 -8 10C-10 -4 -26 -6 -32 2C-38 12 -52 10 -54 0C-58 -8 -70 -6 -72 10C-74 28 -98 26 -98 6C-98 -6 -106 -12 -114 -6C-124 2 -136 -4 -134 -18Z" fill="#F6E2BE" />
      <path d="M-118 -24C-100 -42 -50 -46 0 -46C40 -46 70 -44 90 -38" fill="none" stroke="#FFF9EA" strokeWidth="9" strokeLinecap="round" />
      {specks(21, 9, 200, -40, -12).map((s) => (
        <path key={s.i} d={lump(s.x, s.y, 9, 6, 7, 0.4, s.i + 1)} fill="#9C5A33" />
      ))}
      {specks(33, 22, 220, -46, -6).map((s) => (
        <circle key={s.i} cx={s.x} cy={s.y} r="1.9" fill="#3B2118" />
      ))}
    </g>
  );
}

export function Chicken({ hot = false }: { hot?: boolean }) {
  const [dark, mid, light, shine] = hot
    ? ["#A82E0C", "#E4501B", "#FF7B36", "#FFC09A"]
    : ["#96470F", "#D0761F", "#F0A03A", "#FFE0A0"];
  return (
    <g>
      <path d={lump(0, -32, 126, 34, 24, 0.2, 12)} fill={dark} />
      <path d={lump(-3, -38, 121, 30, 25, 0.24, 5)} fill={mid} />
      {specks(14, 20, 200, -60, -20).map((s) => (
        <path key={s.i} d={lump(s.x * (1 - Math.abs(s.y + 38) / 80), s.y, 8 + s.s * 9, 5 + s.s * 4, 8, 0.5, s.i + 3)} fill={light} />
      ))}
      <path d="M-88 -52C-60 -66 -20 -69 14 -67" fill="none" stroke={shine} strokeWidth="6" strokeLinecap="round" />
      <path d="M34 -65L48 -63" stroke={shine} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

export function Brisket() {
  return (
    <g>
      {[-66, -22, 22, 66].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 ? -4 : 0}) rotate(${[-7, 4, -4, 8][i]})`}>
          <path d="M-52 -12C-56 -46 -40 -56 0 -57C42 -57 56 -46 52 -12C50 -2 -50 -2 -52 -12Z" fill="#2E120B" />
          <path d="M-46 -14C-48 -40 -36 -48 0 -48C36 -48 48 -40 46 -14C44 -7 -44 -7 -46 -14Z" fill="#A8442F" />
          <path d="M-43 -32C-20 -45 20 -45 43 -32" fill="none" stroke="#DB6B5B" strokeWidth="6" strokeLinecap="round" />
          <path d="M-32 -19H-8M4 -23H30M-20 -29H4" stroke="#7C2A1C" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

export function JalapenoRing({ x, y, r = 20, tilt = 0.55, rot = 0 }: { x: number; y: number; r?: number; tilt?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cy="5" rx={r} ry={r * tilt} fill="#235A17" />
      <ellipse rx={r} ry={r * tilt} fill="#4DA52B" />
      <ellipse rx={r * 0.74} ry={r * tilt * 0.72} fill="#C7E58A" />
      <ellipse rx={r * 0.3} ry={r * tilt * 0.3} fill="#4DA52B" />
      <path d={`M${-r * 0.5} 0h.1M${r * 0.5} 0h.1M0 ${-r * tilt * 0.5}h.1`} stroke="#FFF6D0" strokeWidth="4.5" strokeLinecap="round" />
    </g>
  );
}

export function CowboyCandy() {
  return (
    <g>
      <JalapenoRing x={-58} y={-12} r={25} rot={-8} />
      <JalapenoRing x={56} y={-13} r={24} rot={9} />
      <JalapenoRing x={2} y={-9} r={27} />
      <JalapenoRing x={-26} y={-29} r={22} rot={10} />
      <JalapenoRing x={30} y={-31} r={22} rot={-12} />
    </g>
  );
}

function BunTop() {
  return (
    <g>
      <path d="M-122 0C-132 -54 -84 -92 0 -92C84 -92 132 -54 122 0C118 9 -118 9 -122 0Z" fill="#D9822B" />
      <path d="M-112 -14C-116 -56 -76 -84 -4 -84C66 -84 104 -60 108 -22C60 -36 -60 -36 -112 -14Z" fill="#F3AC4C" />
      <path d="M-76 -56C-56 -70 -34 -74 -12 -75" fill="none" stroke="#FFDFA0" strokeWidth="8" strokeLinecap="round" />
      {[[-50, -40], [-16, -56], [22, -66], [44, -42], [8, -34], [76, -48], [-78, -32]].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="6" ry="3.4" fill="#FFF0CC" transform={`rotate(${x / 2} ${x} ${y})`} />
      ))}
    </g>
  );
}
const BunBottom = () => (
  <g>
    <path d="M-120 -32H120C126 -6 108 4 84 4H-84C-108 4 -126 -6 -120 -32Z" fill="#D9822B" />
    <path d="M-120 -32H120C121 -26 121 -22 119 -18H-119C-121 -22 -121 -26 -120 -32Z" fill="#FFD893" />
  </g>
);
const Lettuce = () => (
  <g>
    <path d="M-130 -14C-120 -24 120 -24 130 -14C138 -2 122 6 112 -2C102 -8 96 10 82 4C70 -2 62 12 48 5C36 -2 26 12 12 6C0 0 -12 13 -26 6C-38 0 -50 12 -62 5C-74 -2 -84 11 -96 3C-106 -6 -116 6 -126 0C-134 -4 -134 -10 -130 -14Z" fill="#6DBB36" />
    <path d="M-118 -12C-60 -18 60 -18 118 -12" fill="none" stroke="#B2E06C" strokeWidth="5" strokeLinecap="round" />
  </g>
);
const Tomato = () => (
  <g>
    {[-58, 58].map((x) => (
      <g key={x}>
        <rect x={x - 56} y="-16" width="112" height="17" rx="8.5" fill="#D5301F" />
        <path d={`M${x - 44} -11H${x + 30}`} stroke="#FF8068" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ))}
  </g>
);
const Patty = () => (
  <g>
    <path d={lump(0, -21, 124, 22, 22, 0.12, 6)} fill="#4A2014" />
    <path d="M-104 -30C-50 -40 50 -40 104 -30" fill="none" stroke="#7D4029" strokeWidth="7" strokeLinecap="round" />
  </g>
);
const Cheese = () => (
  <path d="M-122 -10H122L96 2L74 26C68 32 60 30 56 22L46 2H-28L-52 20C-58 26 -66 24 -70 16L-80 2H-112Z" fill="#FFB81F" />
);
const BlueCheese = () => (
  <g>
    {specks(18, 11, 210, -14, -2).map((s) => (
      <g key={s.i}>
        <path d={lump(s.x, s.y, 14, 10, 7, 0.4, s.i + 2)} fill="#F7F5E6" />
        <circle cx={s.x + 3} cy={s.y} r="3" fill="#6F93AD" />
      </g>
    ))}
  </g>
);
const Plate = ({ y = 0 }: { y?: number }) => (
  <g transform={`translate(0 ${y})`}>
    <ellipse cy="20" rx="176" ry="13" fill="#2B1510" opacity=".18" />
    <path d="M-182 -6H182C170 12 120 20 0 20C-120 20 -170 12 -182 -6Z" fill="#DCE9E6" />
    <ellipse cy="-6" rx="182" ry="13" fill="#FFFFFF" />
    <ellipse cy="-6" rx="138" ry="8" fill="#EAF2EF" />
  </g>
);
const At = ({ y, s = 1, children }: { y: number; s?: number; children: React.ReactNode }) => (
  <g transform={`translate(0 ${y}) scale(${s})`}>{children}</g>
);
const Fries = ({ side }: { side: 1 | -1 }) => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x="-5" y="-62" width="11" height="62" rx="3" fill={i % 2 ? "#FFD256" : "#F3B431"} transform={`translate(${side * (128 + i * 6)} -4) rotate(${side * (-38 + i * 23)})`} />
    ))}
  </g>
);

function Nachos() {
  const chips: [number, number, number][] = [
    [-120, -26, -20], [-78, -40, 12], [-34, -34, -8], [12, -40, 18], [58, -36, -14], [104, -26, 24],
    [-88, -74, 28], [-40, -84, -12], [6, -88, 8], [52, -80, -22], [88, -66, 14], [-20, -122, -16], [28, -126, 20],
  ];
  return (
    <g>
      {chips.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M-38 28C-42 24 -4 -42 2 -42C8 -42 42 22 38 28C34 33 -34 33 -38 28Z" fill={i % 2 ? "#F2AC36" : "#FFC653"} />
          <path d="M-22 20L0 -22" stroke="#FFE39A" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <path d="M-108 -66C-82 -88 -60 -108 -30 -122C-6 -136 34 -136 54 -112C72 -94 96 -84 108 -60C114 -44 98 -40 92 -54C84 -60 78 -48 78 -34C76 -20 60 -22 60 -40C54 -52 40 -48 38 -34C38 -6 14 -8 14 -34C10 -48 -6 -50 -12 -38C-16 -22 -32 -24 -34 -42C-42 -52 -54 -48 -56 -30C-58 -14 -76 -18 -74 -38C-78 -52 -90 -48 -96 -52C-106 -52 -114 -58 -108 -66Z" fill="#FFF0CF" />
      {specks(40, 9, 150, -108, -56).map((s) => (
        <path key={s.i} d={lump(s.x, s.y, 17, 10, 8, 0.4, s.i + 1)} fill={s.i % 3 ? "#8A3423" : "#4A1A10"} />
      ))}
      {specks(52, 16, 170, -112, -44).map((s) => (
        <rect key={s.i} x={s.x} y={s.y} width="10" height="9" rx="2.5" fill={["#E2382A", "#FFFFFF", "#4FA62E"][s.i % 3]} transform={`rotate(${s.a} ${s.x} ${s.y})`} />
      ))}
      <path d={lump(8, -134, 36, 21, 11, 0.24, 7)} fill="#5E9C28" />
      <path d={lump(4, -140, 29, 14, 10, 0.26, 2)} fill="#9CCB4A" />
      <JalapenoRing x={-54} y={-94} r={17} rot={-16} />
      <JalapenoRing x={64} y={-84} r={17} rot={14} />
      <JalapenoRing x={-8} y={-70} r={16} />
    </g>
  );
}

const Base = ({ children }: { children: React.ReactNode }) => (
  <>
    <Plate y={0} />
    <At y={-2}><Biscuit /></At>
    <At y={-52}><Potatoes /></At>
    <At y={-98}><Eggs /></At>
    <At y={-112}><Gravy /></At>
    {children}
  </>
);

const dishes = {
  "mother-clucker": (
    <Base>
      <At y={-146} s={0.9}><Chicken /></At>
      <At y={-196} s={0.85}><CowboyCandy /></At>
    </Base>
  ),
  "texas-benedict": (
    <Base>
      <At y={-148} s={0.95}><Brisket /></At>
      <At y={-196} s={0.6}><CowboyCandy /></At>
    </Base>
  ),
  nachos: (
    <>
      <Plate />
      <At y={-6} s={1.15}><Nachos /></At>
    </>
  ),
  burger: (
    <>
      <Plate />
      <Fries side={1} />
      <At y={-8}><BunBottom /></At>
      <At y={-36}><Patty /></At>
      <At y={-68}><Cheese /></At>
      <At y={-76}><Tomato /></At>
      <At y={-92}><Lettuce /></At>
      <At y={-108}><BunTop /></At>
    </>
  ),
  buffalo: (
    <>
      <Plate />
      <Fries side={-1} />
      <At y={-8}><BunBottom /></At>
      <At y={-40}><Lettuce /></At>
      <At y={-50}><Tomato /></At>
      <At y={-60}><Chicken hot /></At>
      <At y={-116}><BlueCheese /></At>
      <At y={-124}><BunTop /></At>
    </>
  ),
};
export type DishArt = keyof typeof dishes | "bun";

export function Dish({ art, className }: { art: DishArt; className?: string }) {
  if (art === "bun") return <CinnamonBun id="dish-bun" className={className} />;
  return (
    <svg viewBox="-190 -245 380 285" className={className} aria-hidden="true">
      {dishes[art]}
    </svg>
  );
}

/* ---------- Scenery ---------- */

export function Rays({ className }: { className?: string }) {
  let d = "";
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const b = a + Math.PI / 18;
    d += `M0 0L${n(Math.cos(a) * 1000)} ${n(Math.sin(a) * 1000)}L${n(Math.cos(b) * 1000)} ${n(Math.sin(b) * 1000)}Z`;
  }
  return (
    <svg viewBox="-1000 -1000 2000 2000" className={className} aria-hidden="true">
      <path d={d} fill="#FFE08A" />
    </svg>
  );
}

/** One wave strip, drawn twice as wide as the screen so it can loop. */
export function Waves({ className, color, amp = 14, count = 12 }: { className?: string; color: string; amp?: number; count?: number }) {
  const w = 2400 / count;
  let d = `M0 ${amp}`;
  for (let i = 0; i < count; i++) d += `q${w / 4} ${-amp * 1.3} ${w / 2} 0t${w / 2} 0`;
  return (
    <svg viewBox="0 0 2400 200" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d={`${d}V200H0Z`} fill={color} />
    </svg>
  );
}

export function Palm({ className }: { className?: string }) {
  const fronds = [-168, -140, -108, -72, -38, -8, 20, 196];
  return (
    <svg viewBox="0 0 400 620" className={className} aria-hidden="true">
      <path d="M262 620C272 470 250 320 196 186L214 178C282 310 312 470 318 620Z" fill="#8A4B22" />
      <path d="M262 620C272 470 250 320 196 186L204 182C264 316 288 470 288 620Z" fill="#B96F35" />
      {[260, 330, 400, 470, 540].map((y, i) => (
        <path key={y} d={`M${232 + i * 9} ${y}q20 10 ${34 + i} -2`} fill="none" stroke="#6B3515" strokeWidth="5" strokeLinecap="round" />
      ))}
      {fronds.map((a, i) => (
        <g key={a} transform={`translate(204 184) rotate(${a})`}>
          <path d="M0 0C50 -46 130 -42 186 18C172 12 168 16 170 28C154 10 146 12 148 30C132 8 124 8 124 28C110 6 100 6 98 24C86 4 76 4 72 20C58 6 30 4 0 0Z" fill={i % 2 ? "#3C8C27" : "#5DB338"} />
          <path d="M4 -2C60 -34 120 -28 168 8" fill="none" stroke="#A4DB63" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="194" cy="198" r="15" fill="#6B3515" />
      <circle cx="220" cy="202" r="15" fill="#8A4B22" />
    </svg>
  );
}

export function Boat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 120" className={className} aria-hidden="true">
      <path d="M48 62V22H132V62" fill="none" stroke="#2B1510" strokeWidth="5" />
      <path d="M36 26C60 14 120 14 146 26Z" fill="#FFFEFA" />
      <path d="M6 58C60 70 150 70 214 46C206 82 190 104 172 106H40C20 104 10 84 6 58Z" fill="#FFFEFA" />
      <path d="M12 78C70 90 150 88 205 70C198 90 186 104 172 106H40C26 104 17 92 12 78Z" fill="#F4693A" />
      <path d="M150 62V6" stroke="#2B1510" strokeWidth="4" />
      <path d="M150 6H190V32H150Z" fill="#DB2B20" />
      <path d="M150 6L190 32" stroke="#FFFEFA" strokeWidth="7" />
    </svg>
  );
}

export function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 90" className={className} aria-hidden="true">
      <path d="M14 90C-8 62 26 42 56 52C64 14 120 2 146 32C176 8 222 24 222 54C256 40 304 62 288 90Z" fill="#FFF6DA" />
    </svg>
  );
}

const STAR = "M0 -10L2.9 -3.2L10.2 -2.9L4.6 1.9L6.4 9L0 5L-6.4 9L-4.6 1.9L-10.2 -2.9L-2.9 -3.2Z";

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="-11 -11 22 21" className={className} fill="currentColor" aria-hidden="true">
      <path d={STAR} />
    </svg>
  );
}

/** Felt cowboy hat. */
export function Hat({ className }: { className?: string }) {
  return (
    <svg viewBox="-160 -130 320 180" className={className} aria-hidden="true">
      <path d="M-154 -22C-150 -40 -128 -32 -108 -14C-60 18 60 18 108 -14C128 -32 150 -40 154 -22C156 14 84 44 0 44C-84 44 -156 14 -154 -22Z" fill="#3A1A10" />
      <path d="M-84 8C-84 -50 -78 -112 -46 -120C-26 -124 -14 -106 0 -106C14 -106 26 -124 46 -120C78 -112 84 -50 84 8C50 26 -50 26 -84 8Z" fill="#6B3319" />
      <path d="M-74 -10C-72 -62 -66 -104 -44 -109C-34 -110 -28 -104 -22 -98C-46 -80 -52 -40 -52 2C-62 0 -70 -4 -74 -10Z" fill="#8F4A26" />
      <path d="M0 -106C14 -106 26 -124 46 -120C54 -118 60 -112 65 -104C40 -108 20 -84 0 -84C-12 -84 -24 -94 -34 -102C-20 -116 -12 -106 0 -106Z" fill="#4A2112" />
      <path d="M-85 -14C-50 6 50 6 85 -14L84 9C50 27 -50 27 -84 9Z" fill="#22B3BD" />
      <g transform="translate(0 10) scale(1.5)" fill="#FFC93C"><path d={STAR} /></g>
      <path d="M-154 -22C-152 -30 -146 -33 -138 -31C-146 4 -76 32 0 32C76 32 146 4 138 -31C146 -33 152 -30 154 -22C156 14 84 44 0 44C-84 44 -156 14 -154 -22Z" fill="#8F4A26" />
    </svg>
  );
}

/** A Texas armadillo on a Caribbean holiday, floating on a cinnamon bun. */
export function Armadillo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 170" className={className} aria-hidden="true">
      <path d="M44 104C18 100 6 84 2 62C16 80 32 86 54 86Z" fill="#9A7668" />
      <path d="M40 118C34 62 74 30 118 30C160 30 184 62 184 118Z" fill="#B8968A" />
      <path d="M52 92C56 56 84 38 116 38C130 38 140 42 148 47C118 44 78 56 66 96Z" fill="#D9BBAE" />
      {[78, 98, 118, 138].map((x) => (
        <path key={x} d={`M${x} 118C${x - 6} 84 ${x} 54 ${x + 12} ${x < 90 ? 42 : 34}`} fill="none" stroke="#7F5C50" strokeWidth="4.5" strokeLinecap="round" />
      ))}
      <path d="M166 70C162 44 168 30 178 28C188 34 190 52 186 68Z" fill="#9A7668" />
      <path d="M168 76C176 56 204 56 218 72C232 82 246 90 252 96C254 104 246 108 236 107C214 110 180 114 170 100Z" fill="#CBA99C" />
      <rect x="192" y="66" width="36" height="25" rx="11" fill="#F4693A" transform="rotate(18 210 78)" />
      <rect x="197" y="70" width="26" height="16" rx="7" fill="#C9F1F2" transform="rotate(18 210 78)" />
      <circle cx="213" cy="80" r="4.5" fill="#2B1510" />
      <path d="M194 76L170 66" stroke="#F4693A" strokeWidth="6" />
      <path d="M232 106C252 112 258 88 250 62L246 18" fill="none" stroke="#FFC93C" strokeWidth="8" strokeLinecap="round" />
      <path d="M245 30L243 14" stroke="#F4693A" strokeWidth="9" strokeLinecap="round" />
      <path d="M20 128C20 106 70 102 124 102C178 102 228 106 228 128C228 152 178 162 124 162C70 162 20 152 20 128Z" fill="#C8661F" />
      <path d="M20 124C20 104 70 100 124 100C178 100 228 104 228 124C228 140 178 146 124 146C70 146 20 140 20 124Z" fill="#F3AC4C" />
      <path d="M36 120C50 106 90 104 124 104C164 104 204 108 212 120C218 132 200 128 196 140C192 148 182 144 180 134C166 128 150 130 146 142C142 150 130 148 130 136C112 130 96 132 92 144C88 150 78 148 78 136C64 130 30 134 36 120Z" fill="#FFF8E8" />
    </svg>
  );
}

/** The real place: bright blue porch, white lattice, hand-cut sign on the roof. */
export function Porch({ className }: { className?: string }) {
  const posts = [20, 246, 472, 698];
  return (
    <svg viewBox="0 -26 740 546" className={className} aria-hidden="true">
      <path d="M0 236H740V470H0Z" fill="#0A4E63" />
      <path d="M262 250H472V470H262Z" fill="#FFC93C" />
      <g stroke="#FFFEFA" strokeWidth="5" opacity=".92">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M${40 + i * 27} 250L${Math.max(40, 40 + i * 27 - 100)} ${i * 27 > 100 ? 350 : 250 + i * 27}M${40 + i * 27} 250L${Math.min(246, 140 + i * 27)} ${Math.min(350, 250 + 246 - 40 - i * 27)}`} />
        ))}
        <path d="M40 350H246" />
      </g>
      {/* Lamps */}
      {[150, 367, 590].map((x) => (
        <g key={x}>
          <path d={`M${x} 236V268`} stroke="#2B1510" strokeWidth="4" />
          <path d={`M${x - 24} 288C${x - 20} 268 ${x + 20} 268 ${x + 24} 288Z`} fill="#F4693A" />
          <path d={`M${x - 11} 288a11 9 0 0022 0Z`} fill="#FFF1C4" />
        </g>
      ))}
      {/* The porthole mural */}
      <circle cx="367" cy="342" r="42" fill="#8F4A26" />
      <circle cx="367" cy="342" r="35" fill="#22B3BD" />
      <g transform="translate(367 344) scale(.34)"><TurtleShape /></g>
      {/* Tables with a bun and a coffee */}
      {[120, 560].map((x) => (
        <g key={x}>
          <rect x={x - 62} y="386" width="146" height="12" rx="4" fill="#B96F35" />
          <path d={`M${x - 40} 398V470M${x + 62} 398V470`} stroke="#8A4B22" strokeWidth="9" />
          <ellipse cx={x - 14} cy="384" rx="34" ry="5" fill="#FFFEFA" />
          <path d={`M${x - 38} 382C${x - 38} 352 ${x + 10} 352 ${x + 10} 382Z`} fill="#EE9A3F" />
          <path d={`M${x - 36} 370C${x - 32} 350 ${x + 4} 350 ${x + 8} 370C${x + 2} 378 ${x - 4} 366 ${x - 12} 374C${x - 20} 380 ${x - 26} 366 ${x - 36} 370Z`} fill="#FFF8E8" />
          <rect x={x + 32} y="360" width="26" height="26" rx="5" fill="#F4693A" />
          <path d={`M${x + 58} 366c12-2 12 14 0 13`} fill="none" stroke="#F4693A" strokeWidth="5" />
        </g>
      ))}
      {/* Posts, railing, roof */}
      {posts.map((x) => (
        <rect key={x} x={x} y="232" width="22" height="270" fill="#1E8FE0" />
      ))}
      <rect x="0" y="418" width="740" height="13" rx="4" fill="#3BA6F0" />
      <rect x="0" y="482" width="740" height="13" rx="4" fill="#1573BC" />
      {Array.from({ length: 31 }, (_, i) => (
        <rect key={i} x={6 + i * 24} y="430" width="10" height="54" fill="#1E8FE0" />
      ))}
      <rect x="0" y="494" width="740" height="26" fill="#8A4B22" />
      <path d="M-4 196H744V220H-4Z" fill="#FFFEFA" />
      <path d="M-4 220H744V240H-4Z" fill="#1E8FE0" />
      {/* Roof sign: bun, cupcake and palm, like the real one */}
      <path d="M262 196V150M478 196V150" stroke="#8A4B22" strokeWidth="9" />
      <path d="M210 158C270 138 470 138 530 158C536 176 528 188 516 188H224C212 188 204 176 210 158Z" fill="#FFFEFA" />
      <g transform="translate(300 108) scale(.3)">
        <circle r="196" fill="#A9521A" />
        <path d={DOUGH} fill="none" stroke="#FFC65A" strokeWidth="31" strokeLinecap="round" />
      </g>
      <path d="M384 94H462L450 150H396Z" fill="#22B3BD" />
      <path d="M404 98L410 148M423 98V148M442 98L436 148" stroke="#0B7A86" strokeWidth="5" />
      <path d="M376 96C362 78 378 62 392 62C392 40 412 38 420 14C440 24 438 44 444 50C462 52 462 64 460 68C476 74 476 92 464 98Z" fill="#DDF6F4" />
      <path d="M392 82H440M404 62H428" stroke="#22B3BD" strokeWidth="5" strokeLinecap="round" />
      <path d="M484 150C488 110 482 78 470 46L480 44C496 78 500 112 498 150Z" fill="#8A4B22" />
      {[-165, -128, -88, -48, -10, 24].map((a) => (
        <path key={a} d="M0 0C18 -16 46 -14 62 6C44 2 22 6 0 0Z" fill="#4FA62E" transform={`translate(475 46) rotate(${a})`} />
      ))}
    </svg>
  );
}

function TurtleShape() {
  return (
    <g>
      <path d="M-34 -40C-60 -96 -96 -104 -112 -84C-96 -76 -74 -46 -52 -16ZM34 -40C60 -96 96 -104 112 -84C96 -76 74 -46 52 -16Z" fill="#3C8C27" />
      <path d="M-40 40C-66 48 -78 66 -72 80C-56 78 -40 66 -28 56ZM40 40C66 48 78 66 72 80C56 78 40 66 28 56Z" fill="#3C8C27" />
      <path d="M-18 -62C-22 -96 22 -96 18 -62Z" fill="#5DB338" />
      <circle cx="-9" cy="-78" r="3.5" fill="#2B1510" /><circle cx="9" cy="-78" r="3.5" fill="#2B1510" />
      <path d="M0 -70C44 -70 62 -34 58 6C54 46 26 72 0 78C-26 72 -54 46 -58 6C-62 -34 -44 -70 0 -70Z" fill="#8A4B22" />
      <path d="M0 -60L22 -42 18 -14H-18L-22 -42ZM0 62L20 42 18 -4H-18L-20 42ZM-28 -38L-24 -10 -48 6C-50 -14 -44 -30 -28 -38ZM28 -38L24 -10 48 6C50 -14 44 -30 28 -38ZM-24 0L-27 40C-38 32 -46 22 -47 14ZM24 0L27 40C38 32 46 22 47 14Z" fill="#FFB43C" />
    </g>
  );
}
function RayShape() {
  return (
    <g transform="rotate(-18)">
      <path d="M0 40C4 80 20 104 52 124" fill="none" stroke="#06434E" strokeWidth="5" strokeLinecap="round" />
      <path d="M0 -58C14 -60 20 -44 26 -34C60 -32 96 -14 124 18C90 12 56 26 24 42C12 50 -12 50 -24 42C-56 26 -90 12 -124 18C-96 -14 -60 -32 -26 -34C-20 -44 -14 -60 0 -58Z" fill="#06434E" />
      {[[-76, -4], [-54, -16], [-50, 8], [-28, -12], [-22, 14], [0, -24], [0, 4], [0, 28], [28, -12], [22, 14], [50, 8], [54, -16], [76, -4]].map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r="5" fill="#FFFEFA" />
      ))}
    </g>
  );
}

/** Round wood-framed murals, a nod to the ones painted on the cafe wall. */
export function Porthole({ view, className }: { view: "turtle" | "ray"; className?: string }) {
  return (
    <svg viewBox="-160 -160 320 320" className={className} aria-hidden="true">
      <circle r="158" fill="#6B3319" />
      <circle r="150" fill="#B96F35" />
      <circle r="132" fill="#6B3319" />
      <clipPath id={`hole-${view}`}><circle r="127" /></clipPath>
      <g clipPath={`url(#hole-${view})`}>
        <rect x="-130" y="-130" width="260" height="260" fill="#22B3BD" />
        <path d="M-90 -130L-130 130H-60L-40 -130ZM20 -130L40 130H100L60 -130Z" fill="#5FD0D4" opacity=".55" />
        <path d="M-130 92C-80 70 -30 100 20 86C70 72 100 92 130 80V130H-130Z" fill="#0B7A86" />
        <g fill="none" stroke="#F4693A" strokeWidth="10" strokeLinecap="round">
          <path d="M-88 118V70M-88 94L-106 74M-88 88L-70 66" />
          <path d="M82 118V76M82 100L98 82" stroke="#FF8FA3" />
        </g>
        <g transform="translate(0 -8)">{view === "turtle" ? <TurtleShape /> : <RayShape />}</g>
        {[[-84, -50], [88, 36], [66, -88]].map(([x, y]) => (
          <path key={x} d="M-14 0C-6 -10 8 -9 14 0L22 -7V7L14 0C8 9 -6 10 -14 0Z" fill="#FFC93C" transform={`translate(${x} ${y})`} />
        ))}
      </g>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle key={i} cx={n(Math.cos((i * Math.PI) / 4) * 141)} cy={n(Math.sin((i * Math.PI) / 4) * 141)} r="5" fill="#FFC93C" />
      ))}
    </svg>
  );
}
