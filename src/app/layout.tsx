import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/content/LanguageProvider";
import { ThemeProvider } from "@/content/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "BIPAYHI — Regulated Stablecoin Liquidity and Settlement Infrastructure",
  description:
    "Regulated digital asset liquidity and settlement infrastructure for stablecoin conversion and cross-border settlement.",
  icons: {
    icon: "/Bipayhi_icon.png",
    shortcut: "/Bipayhi_icon.png",
    apple: "/Bipayhi_icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
