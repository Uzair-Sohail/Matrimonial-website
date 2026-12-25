import type { Metadata, Viewport } from "next";
import { Amiri, Poppins, Inter, Noto_Nastaliq_Urdu } from "next/font/google";
import { siteConfig } from "@/lib/config";
import { getT } from "@/lib/i18n";
import { I18nProvider } from "@/lib/i18n/client";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

const serif = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-poppins", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const arabic = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], variable: "--font-amiri", display: "swap" });
const nastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: ["400", "600"], variable: "--font-nastaliq", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getT();
  const description = locale === "en" ? siteConfig.description : t("site.description");
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: `${siteConfig.title} (${siteConfig.urduTitle}) — ${t("site.tagline")}`, template: `%s | ${siteConfig.title}` },
    description,
    openGraph: {
      type: "website", siteName: siteConfig.title, title: siteConfig.title, description,
      url: siteConfig.url, locale: locale === "ur" ? "ur_PK" : "en_US",
    },
    twitter: { card: "summary", title: siteConfig.title, description },
  };
}

export const viewport: Viewport = { themeColor: "#C2185B", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, dict } = await getT();
  return (
    <html lang={locale} dir={locale === "ur" ? "rtl" : "ltr"} className={`${serif.variable} ${sans.variable} ${arabic.variable} ${nastaliq.variable}`}>
      <body>
        <I18nProvider locale={locale} dict={dict}>
          <ToastProvider>{children}</ToastProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
