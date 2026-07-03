"use client";

import { useContent } from "@/content/siteContent";
import { useInView } from "@/hooks/useInView";

export default function ServicesFlow() {
  const [ref, inView] = useInView();
  const { SERVICES_FLOW } = useContent();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <p className="text-xs font-semibold text-navy-400 dark:text-navy-400 tracking-widest uppercase mb-4 text-center">
        {SERVICES_FLOW.title}
      </p>

      {/* Desktop: horizontal flow */}
      <div className="hidden md:flex items-center justify-center gap-0">
        {SERVICES_FLOW.steps.map((step, i) => (
          <div key={step} className="flex items-center">
            {/* Step card */}
            <div className="relative flex flex-col items-center gap-2 px-3 py-4 rounded-xl border border-navy-200 dark:border-navy-700 bg-white dark:bg-navy-800 shadow-sm hover:shadow-md hover:border-accent/30 transition-all duration-300 min-w-[140px] overflow-hidden">
              {/* Top shimmer */}
              <div
                className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent animate-flow-shimmer`}
                style={{ animationDelay: `${i * 0.3}s` }}
              />
              <span className="w-7 h-7 rounded-full bg-navy-800 dark:bg-navy-100 text-white dark:text-navy-900 text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-xs font-semibold text-navy-700 dark:text-navy-200 text-center leading-snug">
                {step}
              </span>
            </div>
            {/* Arrow (not after last) */}
            {i < SERVICES_FLOW.steps.length - 1 && (
              <div className="flex items-center px-2">
                <svg className="w-5 h-5 text-navy-300 dark:text-navy-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile: vertical flow */}
      <div className="flex md:hidden flex-col items-center gap-0">
        {SERVICES_FLOW.steps.map((step, i) => (
          <div key={step} className="flex flex-col items-center">
            <div className="relative flex items-center gap-3 px-4 py-3 rounded-xl border border-navy-200 dark:border-navy-700 bg-white dark:bg-navy-800 shadow-sm w-full max-w-xs overflow-hidden">
              <div
                className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent animate-flow-shimmer`}
                style={{ animationDelay: `${i * 0.3}s` }}
              />
              <span className="w-7 h-7 rounded-full bg-navy-800 dark:bg-navy-100 text-white dark:text-navy-900 text-xs font-bold flex items-center justify-center flex-shrink-0">
                {i + 1}
              </span>
              <span className="text-xs font-semibold text-navy-700 dark:text-navy-200">
                {step}
              </span>
            </div>
            {i < SERVICES_FLOW.steps.length - 1 && (
              <div className="py-1">
                <svg className="w-4 h-4 text-navy-300 dark:text-navy-500 rotate-90" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
