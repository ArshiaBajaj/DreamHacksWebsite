import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://dreamhacks.gt"),
  title: "DreamHacks | High School Hackathon at Georgia Tech",
  description:
    "DreamHacks is a free island-themed hackathon at GT Oasis, organized by high school students for high school students. Late August 2026.",
  openGraph: {
    title: "DreamHacks 2026 — Your Island Adventure Starts Here",
    description: "Free HS hackathon at Georgia Tech. Code, create, explore.",
    images: ["/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
