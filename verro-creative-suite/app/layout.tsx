import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/lib/seo";
import { Bangers, Inter } from "next/font/google";

const bangers = Bangers({ weight: "400", subsets: ["latin"] });
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: site.name,
    template: `%s | ${site.shortName}`
  },
  description: site.description,
  keywords: ["AI writing", "video generator", "thumbnail maker", "post scheduler", "Verro", "creator suite"],
  openGraph: {
    type: "website",
    url: site.siteUrl,
    title: site.name,
    description: site.description,
    siteName: site.name,
    locale: site.locale,
    images: [{ url: "/og-cover.png", width: 1200, height: 630, alt: "Verro Creative Suite" }]
  },
  twitter: {
    card: "summary_large_image",
    site: site.twitter,
    title: site.name,
    description: site.description,
    images: ["/og-cover.png"]
  },
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true
  },
  category: "technology"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.className}`}>
      <body className="bg-brand-bg bg-graffiti-grid">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
