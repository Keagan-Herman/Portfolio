import Link from "next/link";

import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Sparkle } from "@/components/ui/Sparkle";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-[1240px] px-12 pt-24 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-6">
            <SectionLabel numeral="I.">SELECTED WORK · OPERA</SectionLabel>
            <h1 className="reveal font-display text-[length:clamp(48px,6vw,88px)] leading-[0.95] font-medium">
              Three works,
              <br />
              <em className="text-bronze">three constellations.</em>
            </h1>
          </div>
          <p className="reveal flex max-w-[340px] items-start gap-3 text-[15px] leading-[1.7] text-umber">
            <Sparkle size={14} className="mt-1.5 text-rust" />
            Each project is named for the constellation it resembles. Open one to see it up close.
          </p>
        </div>
        <ul className="mt-16 flex flex-col">
          {projects.map((project, index) => (
            <li
              key={project.id}
              className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] items-center gap-16 border-t border-brass py-16"
            >
              <Link
                href={`/work/${project.id}`}
                aria-label={`Open ${project.title}`}
                className={cn("block", index % 2 === 1 && "min-[1100px]:order-2")}
              >
                <DeviceFrame project={project} priority={index === 0} />
              </Link>
              <div className="reveal flex flex-col gap-5">
                <span className="font-label text-xs tracking-[0.28em] text-rust">OPUS {project.num} · {project.sign}</span>
                <h2 className="font-display text-[length:clamp(40px,4.6vw,64px)] leading-[0.95] font-medium">{project.title}</h2>
                <span className="font-display text-[22px] text-bronze italic">{project.kind}</span>
                <Link
                  href={`/work/${project.id}`}
                  className="lift mt-2 flex items-center gap-2.5 self-start rounded-full bg-ink px-[22px] py-3.5 text-sm font-medium text-parchment no-underline"
                >
                  View project
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
