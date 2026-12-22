import { TikTok_Sans } from "next/font/google";

// TikTok’un kendi yazı tipi (açık lisans). Değişken ağırlık + genişlik ekseni.
export const tiktokSans = TikTok_Sans({
  weight: "variable",
  axes: ["wdth"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-tiktok",
});
