import { Geist, Vazirmatn } from "next/font/google";

/**
 * Two families only: a modern Latin sans for English and a Persian family with
 * correct glyph shaping, numerals and punctuation for the RTL locale.
 * Both are self-hosted by `next/font`, so no runtime requests leave the origin.
 */
export const latinSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const persianSans = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
  display: "swap",
  fallback: ["Tahoma", "sans-serif"],
});

export const fontVariables = `${latinSans.variable} ${persianSans.variable}`;
