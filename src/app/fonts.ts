import { Anton, Space_Mono, TikTok_Sans } from "next/font/google";

export const anton = Anton({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-anton",
});

export const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-space-mono",
});

// TikTok’un kendi yazı tipi (açık lisans). Değişken ağırlık + genişlik ekseni.
export const tiktokSans = TikTok_Sans({
  weight: "variable",
  axes: ["wdth"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-tiktok",
});
