import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "700"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  title: "Education for All · Saakshar",
  description:
    "Every child, every elder, every learner deserves to read the world. Why education matters, four pillars of education for all, and how you can help.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body className="font-sans text-body">{children}</body>
    </html>
  );
}
