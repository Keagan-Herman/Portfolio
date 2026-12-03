import content from "@/data/content.json";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ContactSection() {
  const { email, links } = content.contact;

  return (
    <section className="relative overflow-hidden bg-ink text-parchment">
      <svg
        className="anim-spin absolute -top-[120px] -right-[220px] size-[760px] opacity-35"
        viewBox="0 0 600 600"
        aria-hidden="true"
      >
        <circle cx="300" cy="300" r="290" className="fill-none stroke-bronze" />
        <circle cx="300" cy="300" r="270" className="fill-none stroke-bronze" strokeWidth="14" strokeDasharray="1 7" />
        <circle cx="300" cy="300" r="190" className="fill-none stroke-bronze" strokeDasharray="3 10" />
        <path d="M300 10 V590 M10 300 H590" className="stroke-umber" />
      </svg>
      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-10 px-12 pt-24 pb-24">
        <SectionLabel numeral="IV." tone="dark">CONTACT · NUNTIUS</SectionLabel>
        <h1 className="reveal font-display text-[length:clamp(56px,8vw,120px)] leading-[0.9] font-medium">
          Let&apos;s chart
          <br />
          <em className="text-gold">what comes next</em>
          <span className="text-ember">.</span>
        </h1>
        <p className="reveal max-w-[560px] text-lg leading-relaxed text-gold">
          I&apos;m open to full-time developer roles. If your team is hiring, I&apos;d like to hear about it.
        </p>
        <a
          href={`mailto:${email}`}
          className="reveal link-underline self-start pb-1.5 font-display text-[length:clamp(28px,3.4vw,44px)] text-gold no-underline italic"
        >
          {email}
        </a>
        <ul className="reveal flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.url}>
              <a href={link.url} className="lift flex items-center rounded-full border border-bronze px-6 py-3.5 text-sm text-parchment no-underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
