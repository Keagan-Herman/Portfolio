import content from "@/data/content.json";
import { Sparkle } from "@/components/ui/Sparkle";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ExperienceSection() {
  return (
    <section className="mx-auto max-w-[1240px] px-12 pb-32">
      <SectionLabel numeral="III.">EXPERIENCE · ITER</SectionLabel>
      <ol className="mt-12 flex flex-col border-l border-brass">
        {content.experience.map((role) => (
          <li key={`${role.org}-${role.when}`} className="reveal relative flex flex-wrap gap-x-12 gap-y-3 pb-12 pl-10">
            <Sparkle size={18} className="absolute top-0.5 -left-[9px] bg-parchment text-rust" />
            <span className="flex-[0_0_220px] pt-1 font-label text-xs tracking-[0.2em] text-bronze">{role.when}</span>
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2.5">
              <h3 className="font-display text-[32px] leading-[1.1] font-medium">
                {role.title} <em className="font-normal text-bronze">at {role.org}</em>
              </h3>
              {role.points.length > 0 && (
                <ul className="flex list-disc flex-col gap-1.5 pl-[18px] text-[15px] leading-relaxed text-umber">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
