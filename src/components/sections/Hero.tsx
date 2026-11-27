"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { siteConfig, techStackPills, quickStats } from "@/data/portfolio";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";
import Tilt3D from "@/components/motion/Tilt3D";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[15%] top-[15%] h-[500px] w-[500px] rounded-full bg-emerald-500/[0.05] blur-[120px]" />
        <div className="absolute bottom-[25%] right-[15%] h-[400px] w-[400px] rounded-full bg-cyan-400/[0.04] blur-[100px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr,auto] lg:items-center">
        {/* Left: Text Content */}
        <StaggerContainer className="max-w-2xl">
          {/* Tech Stack Pills */}
          <motion.div variants={staggerItem} className="mb-6 flex flex-wrap gap-2">
            {techStackPills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 font-['Fira_Code'] text-xs text-emerald-400"
              >
                {pill}
              </span>
            ))}
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={staggerItem}
            className="font-['Outfit'] text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="bg-gradient-to-r from-white via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              {siteConfig.title}
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.h2
            variants={staggerItem}
            className="mt-4 font-['Outfit'] text-lg font-medium text-slate-400 sm:text-xl"
          >
            {siteConfig.role}
          </motion.h2>

          {/* Bio */}
          <motion.p
            variants={staggerItem}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-500"
          >
            {siteConfig.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={staggerItem} className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.02] hover:shadow-emerald-500/40"
            >
              View Projects
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-6 py-3 text-sm font-semibold text-slate-300 backdrop-blur-sm transition-all hover:border-white/[0.2] hover:bg-white/[0.06]"
            >
              Get In Touch / Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={staggerItem} className="mt-6 flex gap-4">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-slate-500 transition-all hover:border-emerald-500/40 hover:text-emerald-400"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-slate-500 transition-all hover:border-cyan-500/40 hover:text-cyan-400"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Send Email"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-slate-500 transition-all hover:border-purple-500/40 hover:text-purple-400"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </a>
          </motion.div>
        </StaggerContainer>

        {/* Right: Profile Card + Terminal */}
        <Tilt3D className="hidden lg:block">
          <div className="relative w-80">
            {/* Profile Image Card */}
            <motion.div
              className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[rgba(17,24,39,0.75)] p-1 shadow-2xl backdrop-blur-xl"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src={siteConfig.profileImage}
                  alt={siteConfig.name}
                  fill
                  className="object-cover"
                  priority
                  unoptimized
                />
              </div>
              <div className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-500/10 py-2 text-xs font-medium text-emerald-400">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                MongoDB &amp; Oracle Certified
              </div>
            </motion.div>

            {/* Terminal Card */}
            <motion.div
              className="mt-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[rgba(17,24,39,0.9)] font-['Fira_Code'] text-xs shadow-xl backdrop-blur-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                <span className="ml-2 text-slate-600">quick_stats.json</span>
              </div>
              <div className="p-4 text-slate-500">
                <span className="text-slate-600">{"{"}</span>
                {Object.entries(quickStats).map(([key, value], i) => (
                  <div key={key} className="ml-4">
                    <span className="text-cyan-400">&quot;{key}&quot;</span>
                    <span className="text-slate-600">: </span>
                    <span className={typeof value === "number" ? "text-amber-400" : "text-emerald-400"}>
                      {typeof value === "number" ? value : `"${value}"`}
                    </span>
                    {i < Object.entries(quickStats).length - 1 && <span className="text-slate-600">,</span>}
                  </div>
                ))}
                <span className="text-slate-600">{"}"}</span>
              </div>
            </motion.div>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}
