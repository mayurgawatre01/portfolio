import type { Metadata } from "next";
import "./globals.css";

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
      <body className="font-sans antialiased bg-[#040B1C] text-zinc-100 min-h-screen selection:bg-emerald-500/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
