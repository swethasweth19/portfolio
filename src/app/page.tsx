"use client";
import ScrollProgress from "@/components/motion/ScrollProgress";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Certifications from "@/components/sections/Certifications";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      {/* Global scroll progress bar */}
      <ScrollProgress />

      {/* Smart Glass Navbar */}
      <Navbar />

      <main>
        {/* Hero */}
        <Hero />

        {/* About anchor — maps to #about which the navbar links to.
            Hero section serves as the About (profile + bio) content, 
            so we place an invisible anchor here right after Hero. */}
        <div id="about" className="-mt-1 invisible h-0" aria-hidden="true" />

        {/* Projects */}
        <Projects />

        {/* Certifications */}
        <Certifications />

        {/* Skills */}
        <Skills />

        {/* Experience & Education */}
        <Experience />

        {/* Achievements & Photos */}
        <Achievements />

        {/* Contact */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}
