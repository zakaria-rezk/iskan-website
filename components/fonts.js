import { Amiri, IBM_Plex_Sans_Arabic, Cormorant_Garamond, Jost } from "next/font/google";

export const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-ar-display",
  display: "swap",
});

export const plexAr = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-ar-body",
  display: "swap",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-en-display",
  display: "swap",
});

export const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-en-body",
  display: "swap",
});

export const fontClass = [amiri.variable, plexAr.variable, cormorant.variable, jost.variable].join(" ");
