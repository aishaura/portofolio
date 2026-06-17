import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aisha Utwa Haura Karimah | Portfolio & AI Engineer",
  description: "Personal portfolio of Aisha Utwa Haura Karimah, an Informatics Engineering student specializing in Software Engineering, AI/ML, and full-stack applications.",
  keywords: [
    "Aisha Utwa Haura Karimah",
    "UNIDA Gontor",
    "Informatics Engineering",
    "Software Engineer",
    "AI/ML Engineer",
    "VibeLingo",
    "DermaScan AI",
    "Next.js",
    "Tailwind CSS",
    "TypeScript",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen bg-[#f0f9ff] text-slate-800">
        {children}
      </body>
    </html>
  );
}
