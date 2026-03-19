import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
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

import { Providers } from "./providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} antialiased h-full overflow-hidden`}
    >
      <body className="h-full overflow-hidden bg-noise">
        <div
          className="h-full w-full overflow-y-auto overflow-x-hidden relative"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
