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
  title: "Mayur Gawatre | AI/ML & Full Stack Engineer",
  description: "Portfolio of Mayur Gawatre, an AI/ML Engineer, Full Stack Developer, and Open Source Builder specializing in premium AI pipelines and scalable full-stack web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#040B1C] text-zinc-100 min-h-screen selection:bg-emerald-500/20 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
