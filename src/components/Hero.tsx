"use client";

import { useContent } from "@/content/siteContent";
import HeroVisualCard from "./HeroVisualCard";

export default function Hero() {
  const { HERO } = useContent();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 pt-20 md:pt-16">
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-hero-grid opacity-40" aria-hidden="true" />

      {/* Glow orbs — mint / cyan / blue floating */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full animate-glow-float pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.3) 0%, rgba(52,211,153,0.1) 40%, transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 -right-20 w-[450px] h-[450px] rounded-full animate-glow-float-slow pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(52,211,153,0.25) 0%, rgba(56,189,248,0.08) 45%, transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full animate-glow-float pointer-events-none opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 55%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-0 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Text side — wider to let title breathe */}
          <div className="flex-1 max-w-3xl">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-navy-200 text-xs font-semibold tracking-wide mb-6 animate-fade-up backdrop-blur-sm border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" />
              {HERO.badge}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight animate-fade-up max-w-4xl">
              {HERO.title}
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-navy-200 leading-relaxed max-w-3xl animate-fade-up"
               style={{ animationDelay: "0.15s", animationFillMode: "both" }}>
              {HERO.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap gap-4 animate-fade-up"
                 style={{ animationDelay: "0.3s", animationFillMode: "both" }}>
              <a
                href="#contact"
                className="btn-scale btn-glow inline-flex items-center px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 text-white font-semibold text-sm hover:from-emerald-400 hover:to-emerald-300 shadow-lg shadow-emerald-500/25"
              >
                {HERO.ctaContact}
              </a>
              <a
                href="#about"
                className="btn-scale inline-flex items-center px-7 py-3.5 rounded-xl border-2 border-navy-400/50 text-navy-200 font-semibold text-sm hover:border-navy-200 hover:bg-white/5"
              >
                {HERO.ctaLearn}
              </a>
            </div>
          </div>

          {/* Visual card side — reduced width for better balance */}
          <div className="flex-shrink-0 w-full lg:w-[480px] xl:w-[520px] flex justify-center lg:justify-end lg:pt-4">
            <HeroVisualCard />
          </div>
        </div>
      </div>
    </section>
  );
}
