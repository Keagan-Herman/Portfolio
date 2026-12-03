const NUMERALS = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

// Pure markup so the wheel is in the first paint. Every layer that has an intro animation wraps a
// separate idle layer, because two animations on one element would fight over `transform`.
export function HeroWheel() {
  return (
    <div className="hi-wheel relative aspect-square w-(--wheel) justify-self-center" aria-hidden="true">
      <div className="hi-sweep absolute inset-[3%] rounded-full" />

      <div className="hi-outer absolute inset-0">
        <svg className="size-full" viewBox="0 0 600 600">
          <circle cx="300" cy="300" r="292" className="fill-none stroke-bronze" />
          <circle cx="300" cy="300" r="278" className="fill-none stroke-brass opacity-70" strokeWidth="12" strokeDasharray="1 6.25" />
          <circle cx="300" cy="300" r="264" className="fill-none stroke-bronze" />
          <circle cx="300" cy="300" r="222" className="fill-none stroke-umber" />
          <g className="fill-gold font-label" fontSize="17" textAnchor="middle">
            {NUMERALS.map((n, i) => (
              <text key={n} x="300" y="70" transform={`rotate(${i * 30} 300 300)`} className="hi-num" style={{ "--i": i } as React.CSSProperties}>
                {n}
              </text>
            ))}
          </g>
        </svg>
      </div>

      <div className="hi-inner absolute inset-0">
        <svg className="idle anim-spin-reverse size-full [animation-duration:90s]" viewBox="0 0 600 600">
          <circle cx="300" cy="300" r="196" className="fill-none stroke-brass" strokeDasharray="2 9" />
          <circle cx="300" cy="300" r="150" className="fill-none stroke-umber" />
          <path d="M161 161 L439 439 M439 161 L161 439 M300 104 V496 M104 300 H496" className="stroke-umber" />
        </svg>
      </div>

      <div className="hi-dots absolute inset-0">
        <div className="idle anim-orbit-1 absolute inset-[21%]">
          <span className="absolute -top-[9px] left-1/2 -ml-[9px] size-[18px] rounded-full bg-gold shadow-[0_0_24px_rgb(220_200_154/0.6)]" />
        </div>
        <div className="idle anim-orbit-2 absolute inset-[9%]">
          <span className="absolute -bottom-1.5 left-1/2 -ml-1.5 size-3 rounded-full bg-ember" />
        </div>
      </div>

      <div className="hi-sun absolute inset-[37%]">
        <div className="hi-core idle size-full rounded-full bg-ember shadow-[0_0_80px_20px_rgb(196_87_58/0.4)]" />
      </div>
      <div className="hi-corona absolute inset-[37%] -m-1.5 rounded-full border-[3px] border-gold shadow-[0_0_30px_rgb(220_200_154/0.6)]" />
      <div className="hi-shock absolute inset-[37%] rounded-full border-2 border-gold" />
      <div className="hi-moon absolute inset-[37%] rounded-full border border-umber bg-moon" />

      <div className="hi-star absolute inset-[40%]">
        <svg className="idle anim-spin size-full [animation-duration:40s]" viewBox="0 0 100 100">
          <path d="M50 0 L56 44 L100 50 L56 56 L50 100 L44 56 L0 50 L44 44 Z" className="fill-parchment" />
        </svg>
      </div>
    </div>
  );
}
