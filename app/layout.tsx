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

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title,
  description,
  // The preview image comes from app/opengraph-image.tsx; X falls back to it too.
  openGraph: { title, description, siteName: "Saakshar", type: "website", locale: "en_IN", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body className="font-sans text-body">{children}</body>
    </html>
  );
}
