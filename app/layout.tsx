import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Analytics } from "@vercel/analytics/next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import MotionProvider from "@/components/MotionProvider";
import { siteUrl } from "@/data/profile";
import "./globals.css";

const serif = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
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

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <MotionProvider>
          <SiteHeader />
          <ViewTransition
            enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
            exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
            default="none"
          >
            {children}
          </ViewTransition>
          <SiteFooter />
        </MotionProvider>
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
