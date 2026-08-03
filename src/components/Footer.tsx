"use client";

import Image from "next/image";
import { useContent } from "@/content/siteContent";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();
  const { BRAND, FOOTER, SOCIAL } = useContent();

  return (
    <footer className="bg-navy-900 border-t border-navy-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo and email */}
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-24 overflow-hidden" aria-hidden="true">
              <Image
                src={BRAND.iconPath}
                alt=""
                fill
                sizes="96px"
                className="object-cover scale-[1.7] brightness-0 invert"
              />
            </div>
            <div>
              <p className="text-white font-bold">{BRAND.name}</p>
              <a
                href={`mailto:${BRAND.email}`}
                className="text-xs text-navy-300 hover:text-white transition-colors"
              >
                {BRAND.email}
              </a>
            </div>
          </div>

          {/* Nav links & Social */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <nav className="flex gap-6">
              {FOOTER.links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="text-sm text-navy-300 hover:text-white transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>
            <SocialLinks links={SOCIAL} size="sm" />
          </div>
        </div>

        {FOOTER.disclaimer && (
          <div className="mt-6 pt-5 border-t border-navy-700/60">
            <p className="text-center text-[11px] leading-relaxed text-navy-500">
              {FOOTER.disclaimer}
            </p>
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-navy-700 text-center text-xs text-navy-400">
          &copy; {year} {BRAND.name}. {FOOTER.copyright}
        </div>
      </div>
    </footer>
  );
}
