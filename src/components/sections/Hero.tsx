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
        <div className="absolute rounded-full bg-emerald-500/[0.05] blur-[120px]"
          style={{ left: "15%", top: "15%", width: 500, height: 500 }} />
        <div className="absolute rounded-full bg-cyan-400/[0.04] blur-[100px]"
          style={{ bottom: "25%", right: "15%", width: 400, height: 400 }} />
      </div>

      {/* Two-column layout: text left, photo right — using CSS grid with inline fallback */}
      <div
        className="relative mx-auto w-full max-w-7xl px-6 py-12"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: "3rem",
          alignItems: "center",
        }}
      >
        {/* LEFT: Text Content */}
        <StaggerContainer className="max-w-2xl">
          {/* Tech Stack Pills */}
          <motion.div variants={staggerItem} className="mb-6 flex flex-wrap gap-2">
            {techStackPills.map((pill) => (
              <span
                key={pill}
                style={{
                  borderRadius: 9999,
                  border: "1px solid rgba(16,185,129,0.2)",
                  background: "rgba(16,185,129,0.1)",
                  padding: "2px 12px",
                  fontFamily: "'Fira Code', monospace",
                  fontSize: 12,
                  color: "#34d399",
                }}
              >
                {pill}
              </span>
            ))}
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={staggerItem}
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              background: "linear-gradient(135deg, #fff 20%, #38bdf8 60%, #10b981 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              margin: 0,
            }}
          >
            {siteConfig.title}
          </motion.h1>

          {/* Sub-headline */}
          <motion.h2
            variants={staggerItem}
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "1.1rem",
              fontWeight: 500,
              color: "#94a3b8",
              marginTop: "1rem",
            }}
          >
            {siteConfig.role}
          </motion.h2>

          {/* Bio */}
          <motion.p
            variants={staggerItem}
            style={{
              marginTop: "1.25rem",
              maxWidth: 560,
              fontSize: "0.95rem",
              lineHeight: 1.75,
              color: "#64748b",
            }}
          >
            {siteConfig.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={staggerItem} style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            <a
              href="#projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                borderRadius: 12,
                background: "linear-gradient(135deg, #10b981, #38bdf8)",
                padding: "12px 24px",
                fontSize: 14,
                fontWeight: 600,
                color: "#fff",
                textDecoration: "none",
                boxShadow: "0 8px 32px rgba(16,185,129,0.25)",
              }}
            >
              View Projects
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href={siteConfig.resumeUrl}
              download="V_Swetha_Resume.pdf"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                borderRadius: 12,
                border: "1px solid rgba(16,185,129,0.4)",
                background: "rgba(16,185,129,0.08)",
                padding: "12px 24px",
                fontSize: 14,
                fontWeight: 600,
                color: "#34d399",
                textDecoration: "none",
              }}
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={staggerItem} style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
            <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile"
              style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", color: "#64748b", textDecoration: "none" }}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile"
              style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", color: "#64748b", textDecoration: "none" }}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href={`mailto:${siteConfig.email}`} aria-label="Send Email"
              style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", color: "#64748b", textDecoration: "none" }}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </a>
          </motion.div>
        </StaggerContainer>

        {/* RIGHT: Profile Card + Terminal — always on the right via grid */}
        <Tilt3D>
          <div style={{ width: 300 }}>
            {/* Profile Image Card */}
            <motion.div
              style={{
                overflow: "hidden",
                borderRadius: 20,
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(17,24,39,0.75)",
                padding: 4,
                backdropFilter: "blur(12px)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", aspectRatio: "1/1" }}>
                <Image
                  src="/assets/profile.jpg"
                  alt={siteConfig.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Badge */}
              <div style={{
                marginTop: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                borderRadius: 12,
                background: "rgba(16,185,129,0.1)",
                padding: "8px 0",
                fontSize: 11,
                fontWeight: 600,
                color: "#34d399",
              }}>
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                MongoDB &amp; Oracle Certified
              </div>
            </motion.div>

            {/* Terminal Card */}
            <motion.div
              style={{
                marginTop: 16,
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(9,13,22,0.95)",
                overflow: "hidden",
                fontFamily: "'Fira Code', monospace",
                fontSize: 12,
                backdropFilter: "blur(12px)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              {/* Terminal header */}
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(239,68,68,0.7)", display: "inline-block" }} />
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(234,179,8,0.7)", display: "inline-block" }} />
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(34,197,94,0.7)", display: "inline-block" }} />
                <span style={{ marginLeft: 8, color: "#475569", fontSize: 11 }}>quick_stats.json</span>
              </div>
              {/* Terminal body */}
              <div style={{ padding: 14, color: "#475569" }}>
                <span style={{ color: "#334155" }}>{"{"}</span>
                {Object.entries(quickStats).map(([key, value], i) => (
                  <div key={key} style={{ marginLeft: 14 }}>
                    <span style={{ color: "#38bdf8" }}>&quot;{key}&quot;</span>
                    <span style={{ color: "#334155" }}>: </span>
                    <span style={{ color: typeof value === "number" ? "#f59e0b" : "#10b981" }}>
                      {typeof value === "number" ? value : `"${value}"`}
                    </span>
                    {i < Object.entries(quickStats).length - 1 && <span style={{ color: "#334155" }}>,</span>}
                  </div>
                ))}
                <span style={{ color: "#334155" }}>{"}"}</span>
              </div>
            </motion.div>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}
