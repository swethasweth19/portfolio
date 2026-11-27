"use client";
import { motion } from "framer-motion";
import RevealSection from "@/components/motion/RevealSection";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-12">
      <div className="mx-auto max-w-7xl px-6">
        <RevealSection>
          <div className="flex flex-col items-center gap-4 text-center">
            <a
              href="#home"
              className="font-['Fira_Code'] text-lg font-semibold text-white transition-colors hover:text-emerald-400"
            >
              &lt;V SWETHA /&gt;
            </a>
            <p className="text-sm text-slate-500">
              Engineered for high performance, accessibility, and clean design.
            </p>
            <p className="text-xs text-slate-600">
              © 2026 V Swetha. All rights reserved.
            </p>
            <motion.a
              href="#home"
              whileHover={{ y: -2 }}
              className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500 transition-colors hover:text-emerald-400"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              Back to top
            </motion.a>
          </div>
        </RevealSection>
      </div>
    </footer>
  );
}
