import Link from "next/link";

import content from "@/data/content.json";
import { HeroIntro } from "@/components/sections/HeroIntro";
import { HeroWheel } from "@/components/sections/HeroWheel";

// Seeded so server and client render identical stars.
const STARS = (() => {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 70 }, () => ({
    x: (rnd() * 100).toFixed(2),
    y: (rnd() * 100).toFixed(2),
    size: rnd() > 0.85 ? 3 : rnd() > 0.5 ? 2 : 1,
    delay: (rnd() * 4).toFixed(2),
  }));
})();

export function HeroSection() {
  const { name, location, availability, intro } = content;

  return (
    <section className="hero-intro relative min-h-[760px] overflow-hidden bg-ink text-parchment">
      <HeroIntro />
      {STARS.map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="idle anim-twinkle absolute rounded-full bg-parchment"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        />
      ))}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-7 hidden -translate-y-1/2 rotate-180 font-label text-[11px] tracking-[0.4em] text-brass [writing-mode:vertical-rl] min-[821px]:block"
      >
        PER ASPERA AD ASTRA
      </div>
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-7 hidden -translate-y-1/2 font-label text-[11px] tracking-[0.4em] text-brass [writing-mode:vertical-rl] min-[821px]:block"
      >
        ARS LONGA · VITA BREVIS
      </div>

      <div className="relative mx-auto max-w-[1240px] px-6 min-[821px]:px-12">
        <div className="grid items-center gap-12 pt-16 pb-10 min-[821px]:grid-cols-[minmax(0,1fr)_var(--wheel)] min-[821px]:pt-12">
          <div className="relative z-10 order-2 flex flex-col gap-7 min-[821px]:order-1">
            <div className="hi-eyebrow flex flex-wrap items-center gap-x-6 gap-y-3.5">
              <span className="flex items-center gap-2.5 rounded-full border border-umber px-4 py-2 text-[13px] text-parchment">
                <span className="idle anim-pulse size-2 rounded-full bg-ember shadow-[0_0_12px_var(--color-ember)]" />
                {availability}
              </span>
              <span className="font-label text-xs tracking-[0.32em] text-brass">MMXXVI · THE PORTFOLIO OF</span>
            </div>
            <h1 className="font-display text-[length:clamp(72px,10vw,148px)] leading-[0.86] font-medium tracking-[-0.02em]">
              <span className="-mx-[0.06em] -mb-[0.14em] block overflow-hidden px-[0.06em] pb-[0.14em]">
                <span className="hi-line1 block">{name.first}</span>
              </span>{" "}
              <span className="-mx-[0.06em] -mb-[0.14em] block overflow-hidden px-[0.06em] pb-[0.14em]">
                <span className="hi-line2 block">
                  <em className="font-normal text-gold">{name.last}</em>
                  <span className="text-ember">.</span>
                </span>
              </span>
            </h1>
            <p className="hi-sub max-w-[480px] text-lg leading-relaxed text-gold">{intro}</p>
            <div className="hi-sub hi-cta flex flex-wrap gap-3.5">
              <Link href="/work" className="lift flex items-center gap-3 rounded-full bg-parchment px-7 py-4 text-[15px] font-medium text-ink no-underline">
                View the works
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M7 1 V13 M2 8 L7 13 L12 8" className="fill-none stroke-ink" strokeWidth="1.4" />
                </svg>
              </Link>
              <Link href="/contact" className="lift flex items-center rounded-full border border-bronze px-7 py-4 text-[15px] text-parchment no-underline">
                Contact me
              </Link>
            </div>
          </div>
          <div className="order-1 justify-self-center min-[821px]:order-2">
            <HeroWheel />
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-brass/30 pt-8 pb-12 font-label text-xs tracking-[0.24em] text-brass">
          <span>{location.toUpperCase()}</span>
          <span aria-hidden="true" className="flex items-center gap-3.5">
            DESCEND
            <span className="relative h-12 w-px bg-brass/30">
              <span className="anim-drop absolute inset-0 bg-gold" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
