import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://dreamhacks.gt"),
  title: "DreamHacks | High School Hackathon at Georgia Tech",
  description:
    "DreamHacks is a free island-themed hackathon at Georgia Tech's Instructional Center, founded by Arshia Bajaj and Sudhith Mannuru. August 30, 2026 · 9 AM–6 PM.",
  openGraph: {
    title: "DreamHacks 2026 — Your Island Adventure Starts Here",
    description:
      "Free HS hackathon at Georgia Tech Instructional Center. Aug 30, 2026 · 9 AM–6 PM.",
    images: ["/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
