/** Roadside signs for a place with no highway. Texans will recognise the genre. */
const boards = [
  { big: "Roatán: 1,165 miles", small: "You can hold it.", look: "bg-ink text-sun" },
  { big: "Gas station burrito. No gas station.", small: "Breakfast Burrito, $5", look: "bg-sun text-ink" },
  { big: "Cleanest plates in the Caribbean", small: "Nobody leaves gravy behind.", look: "bg-foam text-ink" },
  { big: "Fresh brisket on the board!", small: "Brisket Biscuit, $9", look: "bg-sea-deep text-white" },
];

export default function Billboards() {
  return (
    <div className="relative">
      <ul tabIndex={0} aria-label="Roadside billboards" className="relative z-10 flex snap-x gap-6 overflow-x-auto px-5 [scrollbar-width:none] sm:px-8 xl:justify-center [&::-webkit-scrollbar]:hidden">
        {boards.map((b) => (
          <li key={b.big} className="w-[285px] shrink-0 snap-center">
            <div className={`flex h-[190px] flex-col justify-between rounded-lg border-[6px] border-white p-5 ${b.look}`}>
              <p className="font-display text-[1.7rem] leading-[1.05]">{b.big}</p>
              <p className="font-bold">{b.small}</p>
            </div>
            <div className="mx-auto flex h-24 w-3/5 justify-between" aria-hidden="true">
              <span className="w-3.5 bg-ink" />
              <span className="w-3.5 bg-ink" />
            </div>
          </li>
        ))}
      </ul>
      <div className="absolute inset-x-0 bottom-0 flex h-14 items-center overflow-hidden bg-ink" aria-hidden="true">
        <div className="h-1.5 w-full bg-[repeating-linear-gradient(90deg,#FFC93C_0_48px,transparent_48px_92px)]" />
      </div>
    </div>
  );
}
