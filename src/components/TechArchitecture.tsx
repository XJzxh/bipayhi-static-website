"use client";

import { useContent } from "@/content/siteContent";
import { useInView } from "@/hooks/useInView";

export default function TechArchitecture() {
  const [ref, inView] = useInView();
  const { TECH_ARCH } = useContent();

  const layerColors = [
    "from-blue-500/20 to-blue-400/5 border-blue-500/30 text-blue-300",
    "from-cyan-500/20 to-cyan-400/5 border-cyan-500/30 text-cyan-300",
    "from-emerald-500/20 to-emerald-400/5 border-emerald-500/30 text-emerald-300",
    "from-teal-500/20 to-teal-400/5 border-teal-500/30 text-teal-300",
    "from-slate-500/20 to-slate-400/5 border-slate-500/30 text-slate-300",
  ];

  const layerColorsLight = [
    "from-blue-500/10 to-blue-400/5 border-blue-500/20 text-blue-700",
    "from-cyan-500/10 to-cyan-400/5 border-cyan-500/20 text-cyan-700",
    "from-emerald-500/10 to-emerald-400/5 border-emerald-500/20 text-emerald-700",
    "from-teal-500/10 to-teal-400/5 border-teal-500/20 text-teal-700",
    "from-slate-500/10 to-slate-400/5 border-slate-500/20 text-slate-700",
  ];

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <p className="text-xs font-semibold text-navy-400 dark:text-navy-400 tracking-widest uppercase mb-6 text-center">
        {TECH_ARCH.title}
      </p>

      {/* Desktop: side-by-side with connectors */}
      <div className="hidden md:flex items-stretch justify-center gap-0.5">
        {TECH_ARCH.layers.map((layer, i) => (
          <div key={layer} className="flex items-stretch flex-1 min-w-0">
            {/* Connector arrow + flow dot (not before first) */}
            {i > 0 && (
              <div className="flex flex-col items-center justify-center w-6 flex-shrink-0">
                <svg
                  className="w-4 h-4 text-navy-300 dark:text-navy-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
                {/* Flow pulse dot */}
                <span className="w-1 h-1 rounded-full bg-accent/50 dark:bg-accent/50 animate-flow-shimmer mt-0.5" />
              </div>
            )}
            {/* Layer card */}
            <div
              className={`flex-1 card-hover rounded-xl border bg-gradient-to-b p-4 text-center flex flex-col items-center justify-center gap-2 relative overflow-hidden ${
                layerColorsLight[i]
              } dark:${layerColors[i]}`}
            >
              {/* Subtle top shimmer */}
              <div
                className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-40 animate-flow-shimmer`}
              />
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold bg-white/60 dark:bg-white/10 backdrop-blur-sm">
                {i + 1}
              </span>
              <span className="text-xs font-semibold leading-snug">
                {layer}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: vertical stacked */}
      <div className="flex md:hidden flex-col items-center gap-0">
        {TECH_ARCH.layers.map((layer, i) => (
          <div key={layer} className="flex flex-col items-center w-full max-w-xs">
            <div
              className={`w-full card-hover rounded-xl border bg-gradient-to-b p-4 text-center flex items-center gap-3 relative overflow-hidden ${
                layerColorsLight[i]
              } dark:${layerColors[i]}`}
            >
              <div
                className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-30`}
              />
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold bg-white/60 dark:bg-white/10 backdrop-blur-sm flex-shrink-0">
                {i + 1}
              </span>
              <span className="text-xs font-semibold leading-snug flex-1 text-left">
                {layer}
              </span>
            </div>
            {i < TECH_ARCH.layers.length - 1 && (
              <div className="flex flex-col items-center py-1">
                <svg
                  className="w-4 h-4 text-navy-300 dark:text-navy-500 rotate-90"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
                <span className="w-1 h-1 rounded-full bg-accent/50 animate-flow-shimmer" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom data flow label */}
      <p className="mt-4 text-center text-[10px] text-navy-400 dark:text-navy-500 italic">
        API → Compliance → Engine → Settlement → Reconciliation
      </p>
    </div>
  );
}
