"use client";

import { useContent } from "@/content/siteContent";
import { useInView } from "@/hooks/useInView";

function PartnerIcon({ name }: { name: string }) {
  const className = "w-7 h-7";

  switch (name) {
    case "bank":
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
        </svg>
      );
    case "liquidity":
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
        </svg>
      );
    case "custody":
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      );
    case "kyc":
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      );
    case "api":
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
        </svg>
      );
    default:
      return null;
  }
}

export default function PartnerEcosystem() {
  const [ref, inView] = useInView();
  const { PARTNERS } = useContent();

  return (
    <section className="relative py-20 md:py-28 bg-white dark:bg-navy-800 overflow-hidden">
      {/* Network dot pattern background */}
      <div className="absolute inset-0 bg-network-dots pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p
            className={`text-sm font-semibold text-accent tracking-widest uppercase transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {PARTNERS.eyebrow}
          </p>
          <h2
            className={`mt-3 text-3xl md:text-4xl font-bold text-navy-800 dark:text-white leading-tight transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: inView ? "80ms" : "0ms" }}
          >
            {PARTNERS.title}
          </h2>
          <p
            className={`mt-4 text-navy-600 dark:text-navy-300 leading-relaxed transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: inView ? "160ms" : "0ms" }}
          >
            {PARTNERS.description}
          </p>
        </div>

        {/* Partner category cards */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {PARTNERS.categories.map(({ title, description, icon }, i) => (
            <div
              key={title}
              className={`card-hover rounded-2xl bg-navy-50 dark:bg-navy-700/50 border border-navy-100/80 dark:border-navy-700 p-5 shadow-sm hover:shadow-xl hover:border-accent/30 hover:bg-navy-100/50 dark:hover:bg-navy-700/70 transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${200 + i * 80}ms` }}
            >
              <div className="w-11 h-11 rounded-xl bg-navy-200/60 dark:bg-navy-600 text-navy-700 dark:text-navy-200 flex items-center justify-center">
                <PartnerIcon name={icon} />
              </div>
              <h3 className="mt-4 text-base md:text-lg font-bold text-navy-800 dark:text-white leading-snug">
                {title}
              </h3>
              <p className="mt-2 text-sm md:text-base text-navy-500 dark:text-navy-400 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
