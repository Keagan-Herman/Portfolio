import content from "@/data/content.json";
import { Sparkle } from "@/components/ui/Sparkle";

export function TechMarquee() {
  // Duplicated so translating by -50% loops seamlessly.
  const items = [...content.tech, ...content.tech];

  return (
    <div aria-label="Technologies" className="overflow-hidden border-y border-brass bg-gold py-5">
      <div className="anim-marquee flex w-max">
        {items.map((tech, i) => (
          <span
            key={i}
            aria-hidden={i >= content.tech.length}
            className="flex items-center gap-8 pr-8 font-display text-3xl whitespace-nowrap text-ink italic"
          >
            {tech}
            <Sparkle size={14} className="text-bronze" />
          </span>
        ))}
      </div>
    </div>
  );
}
