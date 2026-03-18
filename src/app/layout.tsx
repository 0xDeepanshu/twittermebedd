import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Game Gallery — Discover & Play",
  description:
    "Browse a curated collection of games. Pick one and start playing instantly.",
  twitter: {
    card: "player",
    site: "@playstackmon",
    title: "Game Gallery — Discover & Play",
    description:
      "Browse a curated collection of games. Pick one and start playing instantly.",
    images: ["https://twittermebedd.vercel.app/twitterimage/stackmon.jpg"],
    players: [
      {
        playerUrl: "https://twittermebedd.vercel.app/",
        streamUrl: "https://twittermebedd.vercel.app/",
        width: 1280,
        height: 1280,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-noise">{children}</body>
    </html>
  );
}
