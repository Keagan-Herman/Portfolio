import type { Metadata } from "next";

import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";

export const metadata: Metadata = { title: "About | Keagan Herman" };

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <ExperienceSection />
    </>
  );
}
