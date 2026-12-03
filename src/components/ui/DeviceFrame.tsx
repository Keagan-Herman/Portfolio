"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import type { Project } from "@/types/content";

export function DeviceFrame({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { screenshot, placeholder, title, id } = project;

  return (
    <div className="device relative py-6">
      <div className="device-lap relative z-[1]">
        {/* layoutId shares this frame between the Work list and the project page. */}
        <motion.div
          layoutId={`device-${id}`}
          className="rounded-t-[14px] rounded-b bg-ink p-2.5 pb-3.5 shadow-[0_30px_60px_-30px_rgb(35_30_17/0.6)]"
        >
          <div
            className="relative aspect-[16/10] overflow-hidden rounded-sm bg-sand"
            style={placeholder ? { background: placeholder.tint } : undefined}
          >
            {screenshot ? (
              <Image
                src={screenshot}
                alt={`${title} desktop screenshot`}
                fill
                priority={priority}
                sizes="(min-width: 1240px) 560px, 90vw"
                className="object-cover object-top"
              />
            ) : (
              placeholder && (
                <div
                  className="absolute inset-4 flex items-center justify-center rounded-sm border border-dashed font-label text-xs tracking-[0.2em]"
                  style={{ borderColor: placeholder.line, color: placeholder.label }}
                >
                  {placeholder.text}
                </div>
              )
            )}
          </div>
        </motion.div>
        <div className="-mx-[4%] h-3 rounded-b-[14px] bg-umber" />
      </div>
    </div>
  );
}
