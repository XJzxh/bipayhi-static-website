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
  title: "HIPAYHI — CAD & USDC Wallet for Canada",
  description:
    "A Canadian CAD and USDC wallet platform for deposits, conversion, withdrawals, and planned payment features.",
  icons: {
    icon: [{ url: "/hipayhi-icon.png", type: "image/png", sizes: "256x256" }],
    shortcut: "/hipayhi-icon.png",
    apple: "/hipayhi_logo.png",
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
