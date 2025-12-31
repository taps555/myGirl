import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _playfair = Playfair_Display({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "For my Nifah",
  description: "",
  generator: "TAPS",
  icons: {
    icon: [
      {
        url: "/galeri/foto(1).jpeg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/galeri/foto(1).jpeg",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/galeri/foto(1).jpeg",
        type: "image/svg+xml",
      },
    ],
    apple: "/galeri/foto(1).jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased bg-background`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
