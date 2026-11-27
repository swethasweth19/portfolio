"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { flagshipProjects, additionalProjects, type Project } from "@/data/portfolio";
import RevealSection from "@/components/motion/RevealSection";
import SpotlightCard from "@/components/motion/SpotlightCard";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <RevealSection delay={index * 0.1}>
      <SpotlightCard className="h-full">
        <div className="p-6">
          {/* Badges */}
          <div className="mb-3 flex flex-wrap gap-2">
            {project.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-['Fira_Code'] text-[10px] font-medium text-emerald-400"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="font-['Outfit'] text-xl font-bold text-white">
            {project.title}
          </h3>

          {/* Tech Stack */}
          <p className="mt-1 font-['Fira_Code'] text-xs text-slate-500">
            {project.techStack}
          </p>

          {/* Summary */}
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {project.summary}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {project.detailedSummary}
          </p>

          {/* Deep Dive Accordion */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-4 flex w-full items-center gap-2 text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300"
          >
            <span>Situation &amp; Engineering Solution</span>
            <motion.svg
              animate={{ rotate: expanded ? 180 : 0 }}
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-3 space-y-3 border-t border-white/[0.06] pt-3">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                      The Challenge
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      How I Handled It
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {project.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      The Outcome
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {project.outcome}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Links */}
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 transition-all hover:bg-emerald-500/20"
            >
              Source Code
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            <a
              href={project.secondaryUrl}
              target={project.secondaryUrl.startsWith("#") ? undefined : "_blank"}
              rel={project.secondaryUrl.startsWith("#") ? undefined : "noopener noreferrer"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs font-medium text-slate-400 transition-all hover:border-white/[0.2] hover:text-white"
            >
              {project.secondaryLabel}
            </a>
          </div>
        </div>
      </SpotlightCard>
    </RevealSection>
  );
}

function GitHubRepoCard({ repo }: { repo: GitHubRepo }) {
  const languageColors: Record<string, string> = {
    Python: "#3572A5",
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Java: "#b07219",
    "C++": "#f34b7d",
    C: "#555555",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Jupyter: "#DA5B0B",
  };

  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-white/[0.06] bg-[rgba(17,24,39,0.5)] p-4 transition-all hover:border-white/[0.15] hover:bg-[rgba(26,36,56,0.6)]"
      whileHover={{ y: -2 }}
      layout
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
          <h4 className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">
            {repo.name}
          </h4>
        </div>
        {repo.stargazers_count > 0 && (
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {repo.stargazers_count}
          </div>
        )}
      </div>

      {repo.description && (
        <p className="mt-2 line-clamp-2 text-xs text-slate-500">
          {repo.description}
        </p>
      )}

      <div className="mt-3 flex items-center gap-3">
        {repo.language && (
          <div className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: languageColors[repo.language] || "#8b8b8b" }}
            />
            <span className="text-xs text-slate-500">{repo.language}</span>
          </div>
        )}
        <span className="text-xs text-slate-600">
          Updated {new Date(repo.updated_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
        </span>
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<"featured" | "github">("featured");
  const [githubRepos, setGithubRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(false);

  const allProjects = [...flagshipProjects, ...additionalProjects];

  // Static fallback repos
  const fallbackRepos: GitHubRepo[] = [
    { id: 1, name: "MedAssist", description: "AI-powered healthcare diagnostic platform", html_url: "https://github.com/swethasweth19/MedAssist", language: "Python", stargazers_count: 0, updated_at: new Date().toISOString(), fork: false },
    { id: 2, name: "Lemmetization", description: "NLP Text Processing & Lemmatization Pipeline", html_url: "https://github.com/swethasweth19/Lemmetization", language: "Python", stargazers_count: 0, updated_at: new Date().toISOString(), fork: false },
    { id: 3, name: "leetcode", description: "Algorithmic Problem Solving - LeetCode Solutions", html_url: "https://github.com/swethasweth19/leetcode", language: "Java", stargazers_count: 0, updated_at: new Date().toISOString(), fork: false },
  ];

  useEffect(() => {
    if (activeTab === "github" && githubRepos.length === 0) {
      setLoading(true);
      fetch("https://api.github.com/users/swethasweth19/repos?sort=updated&per_page=12")
        .then((res) => {
          if (!res.ok) throw new Error("Rate limited");
          return res.json();
        })
        .then((data: GitHubRepo[]) => {
          const filtered = data.filter((r) => !r.fork);
          setGithubRepos(filtered.length > 0 ? filtered : fallbackRepos);
        })
        .catch(() => {
          setGithubRepos(fallbackRepos);
        })
        .finally(() => setLoading(false));
    }
  }, [activeTab]);

  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <RevealSection>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1 font-['Fira_Code'] text-xs text-emerald-400">
              Engineering Work
            </span>
            <h2 className="font-['Outfit'] text-3xl font-bold text-white sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-500">
              Real-world applications built with end-to-end architectures, modern frameworks, and measurable impact.
            </p>
          </div>
        </RevealSection>

        {/* Tab Switcher */}
        <RevealSection delay={0.1}>
          <div className="mb-8 flex justify-center">
            <div className="inline-flex rounded-xl border border-white/[0.08] bg-[rgba(17,24,39,0.5)] p-1">
              {(["featured", "github"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="relative rounded-lg px-5 py-2 text-sm font-medium transition-colors"
                >
                  {activeTab === tab && (
                    <motion.div
                      layoutId="projectTab"
                      className="absolute inset-0 rounded-lg bg-emerald-500/20"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 ${activeTab === tab ? "text-emerald-400" : "text-slate-500"}`}>
                    {tab === "featured" ? "Featured" : "All GitHub Repos (Live)"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </RevealSection>

        <AnimatePresence mode="wait">
          {activeTab === "featured" ? (
            <motion.div
              key="featured"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {allProjects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="github"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500/30 border-t-emerald-400" />
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {githubRepos.map((repo) => (
                    <GitHubRepoCard key={repo.id} repo={repo} />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
