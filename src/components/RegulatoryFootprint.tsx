"use client";

import { useContent } from "@/content/siteContent";
import { useInView } from "@/hooks/useInView";

export default function RegulatoryFootprint() {
  const [ref, inView] = useInView();
  const { REGULATORY } = useContent();

  const isLicensed = (status: string) =>
    status === "Licensed" || status === "已获牌照" || status === "ლიცენზირებული";

  return (
    <section className="relative py-20 md:py-28 bg-navy-50 dark:bg-navy-900/50 overflow-hidden">
      {/* Subtle map-like dot background */}
      <div className="absolute inset-0 bg-network-dots opacity-40" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p
            className={`text-sm font-semibold text-accent tracking-widest uppercase transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {REGULATORY.eyebrow}
          </p>
          <h2
            className={`mt-3 text-3xl md:text-4xl font-bold text-navy-800 dark:text-white leading-tight transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: inView ? "80ms" : "0ms" }}
          >
            {REGULATORY.title}
          </h2>
          <p
            className={`mt-4 text-navy-600 dark:text-navy-300 leading-relaxed transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: inView ? "160ms" : "0ms" }}
          >
            {REGULATORY.description}
          </p>
        </div>

        {/* Jurisdiction cards */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REGULATORY.jurisdictions.map((j, i) => {
            const licensed = isLicensed(j.status);
            return (
              <div
                key={j.country}
                className={`relative card-hover rounded-2xl bg-white dark:bg-navy-800 border p-6 shadow-sm hover:shadow-xl transition-all duration-700 ${
                  licensed
                    ? "border-navy-100/80 dark:border-navy-700 hover:border-emerald-400/40"
                    : "border-navy-100/80 dark:border-navy-700 hover:border-amber-400/40"
                } ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${200 + i * 80}ms` }}
              >
                {/* Flag + country */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={j.flagPath}
                    alt={`${j.country} flag`}
                    className="h-5 w-8 rounded-sm object-cover shadow-sm ring-1 ring-navy-200 dark:ring-white/20 flex-shrink-0"
                  />
                  <h3 className="text-xl font-bold text-navy-800 dark:text-white leading-snug">
                    {j.country}
                  </h3>
                </div>

                {/* Status badge */}
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide border ${
                    licensed
                      ? "bg-emerald-50 dark:bg-emerald-900/25 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700/60"
                      : "bg-amber-50 dark:bg-amber-900/25 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-700/60"
                  }`}
                >
                  {/* Shield icon for licensed, clock icon for planned */}
                  {licensed ? (
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                  ) : (
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {j.status}
                </span>

                {/* Description */}
                <p className="mt-4 text-base text-navy-500 dark:text-navy-400 leading-relaxed">
                  {j.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
