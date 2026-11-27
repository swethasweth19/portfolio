"use client";
import { certifications } from "@/data/portfolio";
import RevealSection from "@/components/motion/RevealSection";
import SpotlightCard from "@/components/motion/SpotlightCard";

export default function Certifications() {
  const featured = certifications.filter((c) => c.featured);
  const secondary = certifications.filter((c) => !c.featured);

  return (
    <section id="credentials" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <RevealSection>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1 font-['Fira_Code'] text-xs text-cyan-400">
              Industry Validated
            </span>
            <h2 className="font-['Outfit'] text-3xl font-bold text-white sm:text-4xl">
              Globally Verified Certifications
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-500">
              Internationally recognized, proctored examinations demonstrating software development and AI mastery.
            </p>
          </div>
        </RevealSection>

        {/* Featured Certs */}
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((cert, i) => (
            <RevealSection key={cert.title} delay={i * 0.1}>
              <SpotlightCard className="h-full" spotlightColor="rgba(56, 189, 248, 0.08)">
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                      {cert.badge}
                    </span>
                  </div>
                  <h3 className="font-['Outfit'] text-lg font-bold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{cert.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {cert.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 text-[10px] text-slate-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </RevealSection>
          ))}
        </div>

        {/* Secondary Certs */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {secondary.map((cert, i) => (
            <RevealSection key={cert.title} delay={0.2 + i * 0.08}>
              <SpotlightCard>
                <div className="p-5">
                  <span className="mb-2 inline-block rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-medium text-slate-400">
                    {cert.badge}
                  </span>
                  <h3 className="font-['Outfit'] text-sm font-bold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{cert.description}</p>
                </div>
              </SpotlightCard>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
