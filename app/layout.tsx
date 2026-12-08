import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "700"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: ["700"] });

const title = "Education for All · Saakshar";
const description =
  "Learning is for everyone. No exceptions, no age limit. Why education matters, the big four of education for all, what’s coming next and how you can pull up.";

// Link previews need absolute URLs. Set NEXT_PUBLIC_SITE_URL to the live domain, e.g. https://saakshar.org.
// Without it Next falls back to the Vercel URL, or localhost in development.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
// GitHub Pages serves the site from a sub-path; next.config.ts reads the same variable.
const basePath = process.env.PAGES_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title,
  description,
  // The preview image comes from app/og.png/route.tsx. Metadata URLs resolve against metadataBase,
  // which already holds the sub-path, so these stay relative to it.
  openGraph: {
    title,
    description,
    siteName: "Saakshar",
    type: "website",
    locale: "en_IN",
    url: "./",
    images: [{ url: "og.png", width: 1200, height: 1200, alt: "Saakshar: Learning is for everyone. No exceptions, no age limit." }],
  },
  // "summary" is X's square card; summary_large_image would crop the square to 2:1.
  twitter: { card: "summary", title, description, images: ["og.png"] },
  // Icon links are not resolved against metadataBase, so they carry the basePath themselves.
  icons: {
    icon: { url: `${basePath}/icon.svg`, type: "image/svg+xml", sizes: "any" },
    apple: { url: `${basePath}/apple-icon.png`, sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body className="font-sans text-body">{children}</body>
    </html>
  );
}
