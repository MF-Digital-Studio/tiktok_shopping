// Herkese açık (gizli olmayan) yapılandırma. Vercel'de NEXT_PUBLIC_* olarak tanımlanır.
// GA4 ölçüm kimliği boşsa analitik ve çerez bandı hiç devreye girmez.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

// Search Console "HTML etiketi" doğrulama kodu (content değeri).
export const GSC_CODE = process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "";

// Canlı alan adı bağlanınca NEXT_PUBLIC_SITE_URL ile değiştirilir.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tiktok-shopping-nu.vercel.app"
).replace(/\/$/, "");
