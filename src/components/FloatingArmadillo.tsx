"use client";

import { useState } from "react";
import { Armadillo } from "./art";

/** Drifts along the top of the footer on a cinnamon bun. Tap for a spin. */
export default function FloatingArmadillo() {
  const [spins, setSpins] = useState(0);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-full h-28 overflow-x-clip">
      <div className="float-across absolute bottom-3 left-[14%]">
        <button type="button" onClick={() => setSpins(spins + 1)} aria-label="Spin the armadillo" className="bob pointer-events-auto block w-28 md:w-36">
          <span key={spins} className={`block ${spins ? "spin-once" : ""}`}>
            <Armadillo className="w-full" />
          </span>
        </button>
        <span role="status">
          {spins > 0 && (
            <span key={spins} className="pop absolute bottom-full left-1/2 w-max -translate-x-1/2 rounded-full bg-ink px-4 py-1.5 font-display text-white">
              {spins % 5 === 0 ? "Okay, I'm dizzy." : "Yeehaw!"}
            </span>
          )}
        </span>
      </div>
    </div>
  );
}
