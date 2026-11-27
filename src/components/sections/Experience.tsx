"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { experienceItems } from "@/data/portfolio";
import RevealSection from "@/components/motion/RevealSection";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const workItems = experienceItems.filter((e) => e.type === "work");
  const eduItems = experienceItems.filter((e) => e.type === "education");

  return (
    <section id="experience" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <RevealSection>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-1 font-['Fira_Code'] text-xs text-amber-400">
              Background
            </span>
            <h2 className="font-['Outfit'] text-3xl font-bold text-white sm:text-4xl">
              Experience &amp; Education
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-500">
              Structured career journey with enterprise engineering and academic milestones.
            </p>
          </div>
        </RevealSection>

        <div ref={containerRef} className="grid gap-16 lg:grid-cols-2">
          {/* Professional Experience */}
          <div>
            <RevealSection>
              <h3 className="mb-8 font-['Outfit'] text-xl font-bold text-white">
                Professional Experience
              </h3>
            </RevealSection>

            <div className="relative">
              {/* Timeline line background */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-white/[0.06]" />
              {/* Animated fill */}
              <motion.div
                className="absolute left-4 top-0 w-px bg-gradient-to-b from-emerald-500 to-cyan-500"
                style={{ height: lineHeight }}
              />

              <div className="space-y-8">
                {workItems.map((item, i) => (
                  <RevealSection key={item.title} delay={i * 0.1}>
                    <div className="group relative pl-12 transition-transform hover:translate-x-1">
                      {/* Dot */}
                      <motion.div
                        className="absolute left-2 top-2 h-5 w-5 rounded-full border-2 border-emerald-500/50 bg-[#090d16]"
                        whileInView={{ scale: [0, 1.2, 1], borderColor: ["rgba(16,185,129,0.5)", "rgba(16,185,129,1)", "rgba(16,185,129,0.7)"] }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.15 }}
                      >
                        <div className="absolute inset-1 rounded-full bg-emerald-500" />
                      </motion.div>

                      <div className="rounded-xl border border-white/[0.06] bg-[rgba(17,24,39,0.5)] p-5 transition-all hover:border-white/[0.12]">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h4 className="font-['Outfit'] text-sm font-bold text-white">
                            {item.title}
                          </h4>
                          <span className="font-['Fira_Code'] text-[10px] text-emerald-400">
                            {item.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">{item.organization}</p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-400">
                          {item.description}
                        </p>
                        {item.bullets && (
                          <ul className="mt-2 space-y-1">
                            {item.bullets.map((b, bi) => (
                              <li key={bi} className="flex gap-2 text-xs text-slate-500">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500/50" />
                                {b}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>
          </div>

          {/* Academic Journey */}
          <div>
            <RevealSection>
              <h3 className="mb-8 font-['Outfit'] text-xl font-bold text-white">
                Academic Journey
              </h3>
            </RevealSection>

            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-white/[0.06]" />
              <motion.div
                className="absolute left-4 top-0 w-px bg-gradient-to-b from-cyan-500 to-purple-500"
                style={{ height: lineHeight }}
              />

              <div className="space-y-8">
                {eduItems.map((item, i) => (
                  <RevealSection key={item.title} delay={i * 0.1}>
                    <div className="group relative pl-12 transition-transform hover:translate-x-1">
                      <motion.div
                        className="absolute left-2 top-2 h-5 w-5 rounded-full border-2 border-cyan-500/50 bg-[#090d16]"
                        whileInView={{ scale: [0, 1.2, 1] }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.15 }}
                      >
                        <div className="absolute inset-1 rounded-full bg-cyan-500" />
                      </motion.div>

                      <div className="rounded-xl border border-white/[0.06] bg-[rgba(17,24,39,0.5)] p-5 transition-all hover:border-white/[0.12]">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h4 className="font-['Outfit'] text-sm font-bold text-white">
                            {item.title}
                          </h4>
                          <span className="font-['Fira_Code'] text-[10px] text-cyan-400">
                            {item.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">{item.organization}</p>
                        {item.badge && (
                          <span className="mt-2 inline-block rounded-full bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-400">
                            {item.badge}
                          </span>
                        )}
                        <p className="mt-2 text-xs leading-relaxed text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
