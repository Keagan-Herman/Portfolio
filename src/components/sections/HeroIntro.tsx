"use client";

import { useEffect, useRef } from "react";

const INTRO_MS = 2700;

// Owns everything JS-side of the intro: skip, session memory, and pausing idle spins off-screen.
// The intro itself is CSS only, gated by html[data-intro] which the inline script in layout.tsx sets.
export function HeroIntro() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const hero = buttonRef.current?.closest("section");

    const observer = new IntersectionObserver(([entry]) => hero?.classList.toggle("hero-paused", !entry.isIntersecting));
    if (hero) observer.observe(hero);

    if (root.dataset.intro !== "play") return () => observer.disconnect();

    try {
      sessionStorage.setItem("intro-played", "1");
    } catch {}

    const skip = () => {
      root.dataset.intro = "skip";
    };
    // Tab must not skip, or keyboard users could never reach the Skip button.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" && e.key !== "Shift") skip();
    };
    const timer = window.setTimeout(skip, INTRO_MS);
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("touchmove", skip, { once: true, passive: true });
    window.addEventListener("scroll", skip, { once: true, passive: true });
    window.addEventListener("keydown", onKey);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
      window.removeEventListener("scroll", skip);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label="Skip intro animation"
      onClick={() => {
        document.documentElement.dataset.intro = "skip";
      }}
      className="hi-skip absolute top-4 right-6 z-20 min-h-11 min-w-11 items-center justify-center rounded-full border border-umber px-5 font-label text-[11px] tracking-[0.24em] text-gold hover:text-parchment"
    >
      SKIP INTRO
    </button>
  );
}
