import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "700"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  title: "Education for All · Saakshar",
  description:
    "Learning is for everyone. No exceptions, no age limit. Why education matters, the big four of education for all, what’s coming next and how you can pull up.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body className="font-sans text-body">{children}</body>
    </html>
  );
}
