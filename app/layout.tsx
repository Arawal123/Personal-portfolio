import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SmoothScroll from "@/components/SmoothScroll";
import { getAllLogs } from "@/lib/content";
import { honours, identity, journey, publications, researchProjects, siteUrl, workProjects } from "@/data/profile";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap"
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Arawal Shukla · Research, Systems, and Engineering", template: "%s · Arawal Shukla" },
  description:
    "The research and engineering profile of Arawal Shukla: Scientific Machine Learning, adaptive AI systems, cyber-resilient control, and reproducible technical work.",
  authors: [{ name: "Arawal Shukla" }],
  creator: "Arawal Shukla",
  openGraph: {
    title: "Arawal Shukla · Research, Systems, and Engineering",
    description:
      "A cinematic personal profile with rigorous research case studies, engineering work, honours, and a searchable research journal.",
    url: siteUrl,
    siteName: "Arawal Shukla",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "Arawal Shukla — Research, systems, and engineering" }]
  },
  twitter: { card: "summary_large_image", title: "Arawal Shukla · Research, Systems, and Engineering", description: "Scientific ML, adaptive AI systems, cyber-resilient control, and reproducible technical work.", images: ["/og.png"] },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#f7f4ef",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const logs = await getAllLogs();
  const searchItems = [
    ...researchProjects.map((item) => ({ type: "Research", title: item.acronym, summary: item.thesis, href: `/research/${item.slug}`, meta: item.status, tags: item.tags })),
    ...logs.map((item) => ({ type: "Log", title: item.title, summary: item.summary, href: `/log/${item.slug}`, meta: item.dateDisplay, tags: item.tags })),
    ...workProjects.map((item) => ({ type: "Work", title: item.title, summary: item.built, href: `/work/${item.slug}`, meta: item.category, tags: [...item.stack] })),
    ...publications.map((item) => ({ type: "Publication", title: item.title, summary: item.abstract, href: "/publications", meta: item.status })),
    ...honours.map((item) => ({ type: "Honour", title: item.title, summary: item.selection, href: "/honours", meta: item.date })),
    ...journey.map((item) => ({ type: "Journey", title: item.title, summary: item.text, href: "/journey", meta: item.year })),
    { type: "Profile", title: identity.education, summary: identity.statement, href: "/profile", meta: "Academic profile" }
  ];
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SmoothScroll />
        <SiteHeader searchItems={searchItems} />
        {children}
        <SiteFooter />
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
