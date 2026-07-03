"use client";

import { useContent } from "@/content/siteContent";
import { useInView } from "@/hooks/useInView";
import TechArchitecture from "./TechArchitecture";

export default function Technology() {
  const [ref, inView] = useInView();
  const { TECHNOLOGY } = useContent();

  return (
    <section id="technology" className="py-20 md:py-28 bg-white dark:bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading with layered stagger */}
        <div ref={ref} className="text-center max-w-2xl mx-auto">
          <p
            className={`text-sm font-semibold text-accent tracking-widest uppercase transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {TECHNOLOGY.eyebrow}
          </p>
          <h2
            className={`mt-3 text-3xl md:text-4xl font-bold text-navy-800 dark:text-white leading-tight transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: inView ? "80ms" : "0ms" }}
          >
            {TECHNOLOGY.title}
          </h2>
          <p
            className={`mt-4 text-navy-600 dark:text-navy-300 leading-relaxed transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: inView ? "160ms" : "0ms" }}
          >
            {TECHNOLOGY.description}
          </p>
        </div>

        {/* Architecture diagram */}
        <div className="mt-12">
          <TechArchitecture />
        </div>

        {/* Feature list */}
        <div className="mt-12 space-y-4">
          {TECHNOLOGY.features.map(({ title, description }, i) => (
            <div
              key={title}
              className={`card-hover flex items-start gap-5 p-5 rounded-xl border border-navy-100 dark:border-navy-700 hover:border-accent/20 hover:bg-navy-50/70 dark:hover:bg-navy-700/50 hover:shadow-md transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${200 + i * 80}ms` }}
            >
              <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-navy-800 dark:bg-navy-600 text-white dark:text-navy-200 text-sm font-bold flex items-center justify-center">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-bold text-navy-800 dark:text-white leading-snug">{title}</h3>
                <p className="mt-1 text-base text-navy-500 dark:text-navy-400 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
