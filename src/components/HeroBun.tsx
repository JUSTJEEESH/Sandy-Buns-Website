"use client";

import { useState } from "react";
import { CinnamonBun, Hat } from "./art";

const sayings = ["Howdy, y'all.", "Fixin' to eat?", "Everything's bigger in West End.", "Bless your heart, have another.", "This ain't my first rodeo.", "Gig 'em.", "Okay, now go get breakfast."];

/** The bun tips its hat when you tap it. */
export default function HeroBun() {
  const [taps, setTaps] = useState(0);

  return (
    <button type="button" onClick={() => setTaps(taps + 1)} aria-label="Say howdy to the bun" className="rise-up absolute inset-0 h-full w-full rounded-full">
      <CinnamonBun id="hero" className="rise absolute inset-0 h-full w-full" />
      <span key={taps} className={`absolute left-[13%] top-[-24%] block w-[74%] origin-[80%_90%] rotate-[-7deg] ${taps ? "tip" : ""}`}>
        <Hat className="w-full" />
      </span>
      <span role="status">
        {taps > 0 && (
          <span key={taps} className="pop absolute left-1/2 top-[30%] w-max max-w-[80vw] -translate-x-1/2 rounded-[1.5rem] bg-ink px-6 py-3 font-display text-xl text-white md:text-2xl">
            {sayings[(taps - 1) % sayings.length]}
          </span>
        )}
      </span>
    </button>
  );
}
