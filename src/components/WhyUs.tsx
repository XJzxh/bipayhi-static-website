"use client";

import { useContent } from "@/content/siteContent";
import { useInView } from "@/hooks/useInView";

/* ─── Reason icons ─── */
function ReasonIcon({ name }: { name: string }) {
  const className = "w-6 h-6";

  switch (name) {
    case "globe":
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
        </svg>
      );
    case "shield-check":
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      );
    case "network":
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
        </svg>
      );
    case "chart":
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
        </svg>
      );
    case "clipboard-list":
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      );
    default:
      return null;
  }
}

/* ─── Infrastructure Network Diagram ─── */
function InfraNetworkDiagram({ inView }: { inView: boolean }) {
  /* Bigger viewBox, center moved down, nodes spread wider */
  const center = { x: 220, y: 120 };

  const nodes = [
    { label: "Compliance Layer", x: 220, y: 30, type: "compliance" },
    { label: "Client Access", x: 345, y: 68, type: "client" },
    { label: "Settlement Layer", x: 325, y: 180, type: "settlement" },
    { label: "Liquidity Layer", x: 115, y: 180, type: "liquidity" },
    { label: "Reporting Layer", x: 95, y: 68, type: "reporting" },
  ];

  const nodeColor = (type: string) => {
    switch (type) {
      case "compliance": return "#34d399";
      case "client": return "#22d3ee";
      case "settlement": return "#34d399";
      case "liquidity": return "#22d3ee";
      case "reporting": return "#818cf8";
      default: return "#34d399";
    }
  };

  return (
    <svg
      className="w-full h-full"
      viewBox="0 0 440 230"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Background dot grid subtle */}
      <defs>
        <pattern id="infra-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="0.6" fill="rgba(255,255,255,0.05)" />
        </pattern>
      </defs>
      <rect width="440" height="230" fill="url(#infra-dots)" />

      {/* Center → peripheral connections */}
      {nodes.map((n, i) => {
        const cx = (center.x + n.x) / 2;
        const cy = (center.y + n.y) / 2 - 10;
        const d = `M ${center.x} ${center.y} Q ${cx} ${cy} ${n.x} ${n.y}`;
        return (
          <path
            key={`conn-${i}`}
            d={d}
            fill="none"
            stroke={nodeColor(n.type)}
            strokeWidth={1}
            strokeLinecap="round"
            className={inView ? "animate-flow-shimmer" : ""}
            style={{ animationDelay: `${0.3 + i * 0.2}s` }}
          />
        );
      })}

      {/* Cross-edges */}
      <path d="M 220 30 Q 160 90 115 180" fill="none" stroke="rgba(52,211,153,0.1)" strokeWidth={0.7} />
      <path d="M 345 68 Q 355 120 325 180" fill="none" stroke="rgba(52,211,153,0.1)" strokeWidth={0.7} />

      {/* Central BIPAYHI node — much bigger */}
      <circle cx={center.x} cy={center.y} r={24} fill="rgba(52,211,153,0.08)" />
      <circle cx={center.x} cy={center.y} r={15} fill="rgba(52,211,153,0.2)" />
      <circle cx={center.x} cy={center.y} r={8} fill="#34d399" />
      <circle cx={center.x} cy={center.y} r={3} fill="white" className="animate-pulse-dot" />

      <text
        x={center.x} y={center.y + 30}
        textAnchor="middle" fill="#6ee7b7"
        fontSize="10" fontWeight="bold" letterSpacing="1.5"
      >
        BIPAYHI
      </text>

      {/* Peripheral nodes — much bigger */}
      {nodes.map((n, i) => (
        <g key={`node-${i}`}>
          <circle cx={n.x} cy={n.y} r={22} fill={`${nodeColor(n.type)}0D`} />
          <circle cx={n.x} cy={n.y} r={12} fill={`${nodeColor(n.type)}18`} />
          <circle cx={n.x} cy={n.y} r={4} fill={nodeColor(n.type)} />

          <text
            x={n.x} y={n.y + 18}
            textAnchor="middle" fill="rgba(255,255,255,0.8)"
            fontSize="9" fontWeight="600"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ─── Badge chip ─── */
function BadgeChip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-white/[0.06] text-navy-300 border border-white/[0.08]">
      {label}
    </span>
  );
}

/* ─── Component ─── */
export default function WhyUs() {
  const [ref, inView] = useInView();
  const { WHY_US } = useContent();
  const { visualCard } = WHY_US;

  return (
    <section id="why-us" className="relative py-20 md:py-28 bg-navy-800 overflow-hidden">
      {/* Subtle network bg */}
      <div className="absolute inset-0 bg-network-dots opacity-40 md:opacity-60 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p
            className={`text-sm font-semibold text-blue-300 tracking-widest uppercase transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {WHY_US.eyebrow}
          </p>
          <h2
            className={`mt-3 text-3xl md:text-4xl font-bold text-white leading-tight transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: inView ? "80ms" : "0ms" }}
          >
            {WHY_US.title}
          </h2>
          <p
            className={`mt-4 text-navy-200 leading-relaxed transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: inView ? "160ms" : "0ms" }}
          >
            {WHY_US.description}
          </p>
        </div>

        {/* Main grid: large visual card + 4 reason cards */}
        <div className="mt-12 grid lg:grid-cols-5 gap-5">
          {/* ─── Large infrastructure network card (3/5 width) ─── */}
          <div
            className={`lg:col-span-3 relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-navy-700/60 via-navy-800/40 to-navy-700/20 shadow-lg transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            {/* Background gradient orbs */}
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-mint/5 blur-3xl pointer-events-none" aria-hidden="true" />
            <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-cyan/5 blur-3xl pointer-events-none" aria-hidden="true" />

            {/* Top glow line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-mint/30 to-transparent" aria-hidden="true" />

            {/* Scan-line overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.01]"
              style={{
                background:
                  "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.015) 2px, rgba(255,255,255,0.015) 4px)",
              }}
            />

            {/* Inner content */}
            <div className="relative p-6 md:p-8 flex flex-col h-full">
              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
                {visualCard.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm text-navy-300 leading-relaxed max-w-lg">
                {visualCard.description}
              </p>

              {/* Infrastructure network diagram — enlarged, centered */}
              <div className="mt-4 flex-1 flex items-center justify-center w-full">
                <div className="w-full aspect-[19/10] min-h-[240px]">
                  <InfraNetworkDiagram inView={inView} />
                </div>
              </div>

              {/* Badge row */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {visualCard.badges.map((badge) => (
                  <BadgeChip key={badge} label={badge} />
                ))}
              </div>
            </div>
          </div>

          {/* ─── 4 reason cards (2/5 width desktop) ─── */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_US.reasons.map(({ title, description, icon }, i) => {
              const chipLabels = ["Licensed", "KYC / KYB", "Settlement", "Reporting"];
              return (
                <div
                  key={title}
                  className={`card-hover rounded-2xl bg-navy-700/50 border border-navy-600/60 p-5 flex flex-col hover:bg-navy-700/80 hover:border-blue-400/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-700 ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${300 + i * 80}ms` }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-blue-400/10 text-blue-300 flex items-center justify-center flex-shrink-0">
                      <ReasonIcon name={icon} />
                    </div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-semibold tracking-wide uppercase bg-navy-600/60 text-navy-300 border border-navy-500/40 flex-shrink-0">
                      {chipLabels[i]}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base md:text-lg font-bold text-white leading-snug">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm md:text-base text-navy-300 leading-relaxed flex-1">
                    {description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
