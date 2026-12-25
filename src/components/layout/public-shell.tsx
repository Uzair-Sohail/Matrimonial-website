import { Header } from "@/components/layout/header";
import { getT } from "@/lib/i18n";
import { Footer } from "@/components/layout/footer";

export async function PublicShell({ children }: { children: React.ReactNode }) {
  const { t } = await getT();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:m-2 focus:rounded focus:bg-white focus:p-2">{t("nav.skip")}</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
