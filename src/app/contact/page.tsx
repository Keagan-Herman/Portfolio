import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = { title: "Contact | Keagan Herman" };

export default function ContactPage() {
  return <ContactSection />;
}
