import content from "@/data/content.json";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function AboutSection() {
  const { about, disciplines } = content;

  return (
    <>
      <section className="mx-auto max-w-[1240px] px-12 pt-24 pb-24">
        <SectionLabel numeral="II.">ABOUT · ORIGO</SectionLabel>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-16">
          <h1 className="reveal font-display text-[length:clamp(36px,4.2vw,56px)] leading-[1.08] font-medium text-pretty">
            {about.headline} <em className="text-bronze">{about.headlineEm}</em>
          </h1>
          <div className="reveal flex flex-col gap-5 text-[17px] leading-[1.75] text-umber">
            {about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Disciplines" className="mx-auto max-w-[1240px] px-12 pb-32">
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-px overflow-hidden rounded-sm border border-gold bg-gold">
          {disciplines.map((d) => (
            <li key={d.num} className="card reveal flex flex-col gap-[18px] bg-parchment px-9 py-10">
              <div className="flex items-center justify-between">
                <span className="font-label text-[13px] tracking-[0.24em] text-rust">ARS {d.num}</span>
                <svg className="card-glyph" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                  <circle cx="20" cy="20" r="19" className="fill-none stroke-brass" />
                  <path d="M20 4 L22 18 L36 20 L22 22 L20 36 L18 22 L4 20 L18 18 Z" className="fill-bronze" />
                </svg>
              </div>
              <h3 className="font-display text-[34px] font-medium">{d.title}</h3>
              <p className="text-[15px] leading-relaxed text-umber">{d.body}</p>
              <span className="font-label text-xs tracking-[0.16em] text-bronze">{d.stack}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
