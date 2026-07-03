"use client";

import { useContent } from "@/content/siteContent";
import { useInView } from "@/hooks/useInView";

export default function About() {
  const [ref, inView] = useInView();
  const { ABOUT } = useContent();

  return (
    <section id="about" className="py-20 md:py-28 bg-white dark:bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div
          className={`grid md:grid-cols-2 gap-12 md:gap-16 items-center transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div>
            <p
              className={`text-sm font-semibold text-accent tracking-widest uppercase transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: inView ? "0ms" : "0ms" }}
            >
              {ABOUT.eyebrow}
            </p>
            <h2
              className={`mt-3 text-3xl md:text-4xl font-bold text-navy-800 dark:text-white leading-tight transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: inView ? "80ms" : "0ms" }}
            >
              {ABOUT.title}
            </h2>
            <div
              className={`mt-6 space-y-4 text-navy-600 dark:text-navy-300 leading-relaxed transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: inView ? "160ms" : "0ms" }}
            >
              {ABOUT.paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>
          </div>

          {/* Capability grid */}
          <div className="grid grid-cols-2 gap-4">
            {ABOUT.stats.map(({ label }, i) => (
              <div
                key={label}
                className={`card-hover rounded-2xl bg-navy-50 dark:bg-navy-700/50 border border-navy-100 dark:border-navy-600 p-6 text-center transition-all duration-700 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${300 + i * 80}ms` }}
              >
                <div className="text-sm font-semibold text-navy-700 dark:text-navy-200 leading-snug">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
