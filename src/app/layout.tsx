import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import "./globals.css";

export const metadata: Metadata = {
  title: "V Swetha | AI/ML & Software Developer",
  description:
    "V Swetha — Software Developer specializing in AI/ML, NLP & Full-Stack Web. MongoDB & Oracle GenAI Certified. Infosys Springboard Intern. National Expo 2nd Prize Winner.",
  keywords: [
    "V Swetha",
    "AI/ML Developer",
    "Software Engineer",
    "Python",
    "Machine Learning",
    "NLP",
    "MongoDB",
    "Portfolio",
  ],
  authors: [{ name: "V Swetha" }],
  openGraph: {
    title: "V Swetha | AI/ML & Software Developer",
    description: "Portfolio of V Swetha — AI/ML, NLP & Full-Stack Engineering.",
    type: "website",
    url: "https://portfolio-xi-blush-95.vercel.app/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@500;600;700;800&family=Fira+Code:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#090d16] font-sans text-slate-300 antialiased">
        <MotionConfig reducedMotion="user">
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
