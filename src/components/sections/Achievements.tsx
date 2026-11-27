"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { achievements } from "@/data/portfolio";
import RevealSection from "@/components/motion/RevealSection";
import SpotlightCard from "@/components/motion/SpotlightCard";

const badgeColorMap: Record<string, string> = {
  gold: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

export default function Achievements() {
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  return (
    <section id="achievements" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <RevealSection>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-1 font-['Fira_Code'] text-xs text-amber-400">
              Recognition &amp; Real Moments
            </span>
            <h2 className="font-['Outfit'] text-3xl font-bold text-white sm:text-4xl">
              Achievements &amp; Event Galleries
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-500">
              Photographic records of competitive accolades, tech expos, quiz coordination, and sports victories. Click any photo to view full-size.
            </p>
          </div>
        </RevealSection>

        <div className="space-y-8">
          {achievements.map((achievement, i) => (
            <RevealSection key={achievement.id} delay={i * 0.1}>
              <SpotlightCard
                className="overflow-visible"
                spotlightColor={
                  achievement.badgeColor === "gold"
                    ? "rgba(245, 158, 11, 0.06)"
                    : achievement.badgeColor === "emerald"
                    ? "rgba(16, 185, 129, 0.06)"
                    : achievement.badgeColor === "cyan"
                    ? "rgba(56, 189, 248, 0.06)"
                    : "rgba(168, 85, 247, 0.06)"
                }
              >
                <div className="p-6" id={achievement.id}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className={`inline-block rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest ${badgeColorMap[achievement.badgeColor]}`}>
                        {achievement.badge}
                      </span>
                      <h3 className="mt-2 font-['Outfit'] text-xl font-bold text-white">
                        {achievement.title}
                      </h3>
                      <p className="text-xs text-slate-500">{achievement.subtitle}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {achievement.description}
                  </p>

                  {/* Tags (for Agentic AI) */}
                  {achievement.tags && achievement.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {achievement.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1 text-xs text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Photo Gallery */}
                  {achievement.photos.length > 0 && (
                    <div className="mt-5">
                      <p className="mb-3 text-xs font-medium text-slate-500">
                        {achievement.id === "expo-gallery"
                          ? "Event & Team Photos (Click to enlarge):"
                          : achievement.id === "quiz-gallery"
                          ? "Event Highlights (Click to enlarge):"
                          : "Championship Moments (Click to enlarge):"}
                      </p>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                        {achievement.photos.map((photo) => (
                          <motion.button
                            key={photo.src}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setLightbox({ src: photo.src, caption: photo.caption })}
                            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.06]"
                          >
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                              unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                            <p className="absolute bottom-2 left-2 right-2 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                              {photo.caption}
                            </p>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </RevealSection>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.caption}
                width={1200}
                height={800}
                className="h-auto max-h-[80vh] w-auto rounded-2xl object-contain"
                unoptimized
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 p-4">
                <p className="text-sm text-white">{lightbox.caption}</p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-transform hover:rotate-90"
                aria-label="Close lightbox"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
