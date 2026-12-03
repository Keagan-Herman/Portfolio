import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DeviceFrame } from "@/components/ui/DeviceFrame";
import ViewfinderFlipCarousel from "@/components/ui/viewfinder-flip-carousel";
import { projects } from "@/lib/projects";

type Params = Promise<{ id: string }>;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  return { title: project ? `${project.title} | Keagan Herman` : "Work | Keagan Herman" };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  const { num, sign, title, kind, description, tags, outcome, repo, site, gallery } = project;

  return (
    <section className="bg-sand">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-14 px-12 pt-16 pb-28">
        <Link href="/work" className="link-underline self-start font-label text-xs tracking-[0.24em] text-rust no-underline">
          BACK TO WORK
        </Link>
        <div className="mx-auto w-full max-w-[860px]">
          <DeviceFrame project={project} priority />
        </div>
        <div className="reveal mx-auto flex w-full max-w-[760px] flex-col gap-6">
          <span className="font-label text-xs tracking-[0.28em] text-rust">OPUS {num} · {sign}</span>
          <h1 className="font-display text-[length:clamp(48px,6vw,88px)] leading-[0.95] font-medium">{title}</h1>
          <span className="font-display text-[26px] text-bronze italic">{kind}</span>
          <p className="text-[17px] leading-[1.75] text-umber">{description}</p>
          {outcome && (
            <div className="flex items-baseline gap-4 border-y border-gold py-4">
              <span className="flex-none font-label text-[11px] tracking-[0.24em] text-rust">OUTCOME</span>
              <span className="font-display text-[24px] leading-snug">{outcome}</span>
            </div>
          )}
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full border border-brass px-3.5 py-[7px] text-[13px] text-umber">
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-2 flex flex-wrap gap-3">
            {repo ? (
              <a href={repo.url} className="lift flex items-center rounded-full bg-ink px-[22px] py-3.5 text-sm font-medium text-parchment no-underline">
                {repo.label}
              </a>
            ) : (
              <span className="flex items-center rounded-full border border-dashed border-bronze px-[22px] py-3.5 text-sm text-umber">
                Private repo, walkthrough on request
              </span>
            )}
            {site && (
              <a href={site.url} className="lift flex items-center rounded-full border border-ink px-[22px] py-3.5 text-sm font-medium text-ink no-underline">
                {site.label}
              </a>
            )}
          </div>
        </div>
        {gallery.length > 0 && (
          <div className="reveal flex flex-col gap-6">
            <span className="font-label text-xs tracking-[0.28em] text-rust">MORE VIEWS · IMAGINES</span>
            <div className="overflow-hidden rounded-sm border border-gold">
              <ViewfinderFlipCarousel
                items={gallery.map((g) => ({ title: g.title, src: g.src }))}
                height="520px"
                size={260}
                roll={0}
                tilt={45}
                foldedWidth={110}
                openWidth={300}
                defaultIndex={0}
                titles
                background="transparent"
                color="var(--color-ink)"
                fontFamily="var(--font-inter), system-ui, sans-serif"
                ariaLabel={`${title} screenshots`}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
