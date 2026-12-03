import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { PageTransition } from "@/components/layout/PageTransition";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://keagan-herman.vercel.app"),
  title: "Keagan Herman | Software Engineer",
  description:
    "Full-stack software engineer working in C#/.NET, TypeScript and REST APIs, with lead-developer experience on two production systems.",
  openGraph: {
    title: "Keagan Herman | Software Engineer",
    description: "Full-stack software engineer with lead-developer experience on two production systems.",
    url: "https://keagan-herman.vercel.app",
    siteName: "Keagan Herman Portfolio",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Keagan Herman | Software Engineer",
    description: "Full-stack software engineer with lead-developer experience on two production systems.",
  },
};

// Runs before first paint so the hero's intro state is decided without touching storage during render.
const INTRO_SCRIPT = `(function(){var s="play";try{if(matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("intro-played"))s="skip"}catch(e){}document.documentElement.dataset.intro=s})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className={`${cinzel.variable} ${cormorant.variable} ${inter.variable} antialiased`}>
        <SiteNav />
        <PageTransition>{children}</PageTransition>
        <SiteFooter />
      </body>
    </html>
  );
}
