"use client";

import Image from "next/image";
import { useContent } from "@/content/siteContent";
import { useInView } from "@/hooks/useInView";

export default function HeroVisualCard() {
  const [ref, inView] = useInView();
  const { HERO_VISUAL } = useContent();
  const v = HERO_VISUAL;

  return (
    <div
      ref={ref}
      className={`relative w-full max-w-sm lg:max-w-[460px] transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="relative p-5 sm:p-6">
        {/* Ultra-subtle backdrop */}
        <div className="absolute inset-0 rounded-xl bg-white/[0.02]" />
        <div className="absolute inset-0 rounded-xl border border-white/[0.06]" />

        <div className="relative z-10">
          {/* ── Header ── */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm sm:text-base font-bold text-white tracking-tight">{v.title}</span>
          </div>

          {/* Section title */}
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px flex-1 bg-white/[0.04]" />
            <span className="text-[10px] sm:text-xs font-semibold text-navy-400 tracking-wider uppercase flex-shrink-0">
              {v.multiChainSectionTitle}
            </span>
            <div className="h-px flex-1 bg-white/[0.04]" />
          </div>

          {/* Rail rows */}
          <div className="divide-y divide-white/[0.04]">
            {v.multiChainRails.map((rail) => {
              const isActive =
                rail.status.toLowerCase().includes("active") ||
                rail.status.toLowerCase().includes("actif") ||
                rail.status === "可用";
              return (
                <div
                  key={rail.chain}
                  className="flex items-center gap-3 py-2.5 sm:py-3 -mx-1 rounded-lg transition-colors hover:bg-white/[0.02]"
                >
                  {/* Chain icon */}
                  <div className="rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden shadow-sm w-9 h-9 bg-white">
                    <Image
                      src={rail.iconPath}
                      alt={rail.chain}
                      width={24}
                      height={24}
                      className="w-6 h-6"
                    />
                  </div>

                  {/* Chain name */}
                  <span className="text-sm sm:text-base font-semibold text-white w-[68px] sm:w-20 flex-shrink-0">
                    {rail.chain}
                  </span>

                  {/* Assets */}
                  <span className="text-[11px] sm:text-xs text-navy-400 flex-1">
                    {rail.assets}
                  </span>

                  {/* Status badge */}
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] sm:text-xs font-semibold uppercase tracking-wider flex-shrink-0 ${
                      isActive
                        ? "bg-emerald-400/15 text-emerald-400"
                        : "bg-blue-400/15 text-blue-400"
                    }`}
                  >
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                    )}
                    {rail.status}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Bottom chips — max 3 */}
          {v.chips && v.chips.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {v.chips.slice(0, 3).map((chip) => (
                <span
                  key={chip}
                  className="px-2 py-[1px] rounded-full text-[9px] sm:text-[10px] font-semibold text-navy-400 bg-white/[0.04] border border-white/[0.06]"
                >
                  {chip}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
