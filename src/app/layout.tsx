import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeInit } from "@/components/ThemeInit";
import { SmoothScrollProvider, CommandPalette } from "@/components/Provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Binod Stark — AI Venture Ecosystem",
  description:
    "Founder building autonomous AI ventures through specialized agents. Hermes, Vector Capital AI, HedgeFund, Sampada, and more.",
  keywords: [
    "Binod Stark",
    "AI ventures",
    "founder",
    "agent ecosystem",
    "autonomous agents",
    "portfolio",
  ],
  metadataBase: new URL("https://binodstark.com"),
  openGraph: {
    title: "Binod Stark — AI Venture Ecosystem",
    description: "A founder operating system: multiple AI ventures run by autonomous agents.",
    type: "website",
    url: "https://binodstark.com",
    siteName: "Binod Stark",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Binod Stark — AI Venture Ecosystem",
    description: "A founder operating system: multiple AI ventures run by autonomous agents.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeInit />
        <SmoothScrollProvider>
          <div className="relative z-10 min-h-screen">{children}</div>
        </SmoothScrollProvider>
        <CommandPalette />
      </body>
    </html>
  );
}
