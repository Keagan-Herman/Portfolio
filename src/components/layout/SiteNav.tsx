"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import content from "@/data/content.json";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/work", label: "I. Work" },
  { href: "/about", label: "II. About" },
  { href: "/contact", label: "III. Contact" },
];

export function SiteNav() {
  const pathname = usePathname();
  const { name, role } = content;

  return (
    <div className="bg-ink text-parchment">
      <nav className="mx-auto flex max-w-[1240px] items-center flex-wrap justify-between gap-x-6 gap-y-2 border-b border-brass/30 px-6 py-5 min-[821px]:px-12 min-[821px]:py-7">
        <Link href="/" className="flex items-center gap-3.5 text-parchment no-underline">
          <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
            <circle cx="22" cy="22" r="21" className="fill-none stroke-brass" />
            <circle cx="22" cy="22" r="15" className="fill-none stroke-brass" strokeDasharray="1 3" />
            <path d="M22 9 L24 20 L35 22 L24 24 L22 35 L20 24 L9 22 L20 20 Z" className="fill-gold" />
          </svg>
          <span className="flex flex-col gap-0.5">
            <span className="font-label text-base tracking-[0.18em]">{name.first.toUpperCase()} {name.last.toUpperCase()}</span>
            <span className="text-[10px] tracking-[0.3em] text-brass">{role.toUpperCase()}</span>
          </span>
        </Link>
        <ul className="flex gap-5 font-label text-[13px] tracking-[0.14em] min-[821px]:gap-9">
          {NAV.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn("link-underline inline-block py-3 no-underline", isActive ? "text-parchment" : "text-gold")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
