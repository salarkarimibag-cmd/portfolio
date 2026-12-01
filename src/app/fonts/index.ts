import { Geist } from "next/font/google";
import localFont from "next/font/local";

// Persian text: Vazirmatn (SIL Open Font License), the same file SK Supplement
// uses, from the `vazirmatn` npm package v33.0.3.
export const vazirmatn = localFont({
  src: "./Vazirmatn-Variable.woff2",
  weight: "100 900",
  variable: "--font-vazirmatn",
});

// English text: Geist, downloaded from Google Fonts at build time.
export const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});
