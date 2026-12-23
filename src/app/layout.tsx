import type { Metadata } from "next";
import "./globals.css";
import { Consent } from "./consent";
import { GSC_CODE, SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(GSC_CODE ? { verification: { google: GSC_CODE } } : {}),
  title: "TikTok Shop Ajansı | Marka ve Creator Başvurusu",
  applicationName: "TikTok Shop Ajans",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "TikTok Shop Ajans",
    title: "TikTok Shop Ajansı | Marka ve Creator Başvurusu",
    description:
      "TikTok Shop’ta marka olarak satış yapmak ya da creator olarak komisyon kazanmak için başvur.",
  },
  twitter: { card: "summary_large_image" },
  description:
    "TikTok Shop’ta marka olarak satış yapmak ya da creator olarak komisyon kazanmak için başvur.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}
        <Consent />
      </body>
    </html>
  );
}
