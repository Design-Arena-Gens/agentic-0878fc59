import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Designado • Customer Support Agent Studio",
  description:
    "Design, deploy, and optimize an AI-powered customer support agent that resolves tickets end-to-end while staying on brand.",
  metadataBase: new URL("https://agentic-0878fc59.vercel.app"),
  openGraph: {
    title: "Designado • Customer Support Agent Studio",
    description:
      "Blueprint your AI support agent with brand tone, automation actions, and measurable KPIs in minutes.",
    url: "https://agentic-0878fc59.vercel.app",
    siteName: "Designado",
  },
  twitter: {
    card: "summary_large_image",
    title: "Designado • Customer Support Agent Studio",
    description:
      "Blueprint your AI support agent with brand tone, automation actions, and measurable KPIs in minutes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50`}>
        {children}
      </body>
    </html>
  );
}

