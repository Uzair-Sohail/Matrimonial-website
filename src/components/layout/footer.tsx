import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { siteConfig, whatsappLink } from "@/lib/config";
import { getT } from "@/lib/i18n";

export async function Footer() {
  const { t } = await getT();
  const wa = whatsappLink();
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-ink text-white/70">
      <div className="pattern-islamic pattern-fade absolute inset-0 opacity-[0.04]" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{t("site.tagline")}</p>
          <p lang="ar" dir="rtl" className="mt-4 font-arabic text-xl text-gold">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا</p>
          <p className="mt-1 text-xs text-white/50">{t("footer.verseRef")}</p>
        </div>
        <div>
          <h3 className="font-serif text-lg text-white">{t("footer.explore")}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-gold" href="/rishtas/male">{t("footer.male")}</Link></li>
            <li><Link className="hover:text-gold" href="/rishtas/female">{t("footer.female")}</Link></li>
            <li><Link className="hover:text-gold" href="/about">{t("nav.about")}</Link></li>
            <li><Link className="hover:text-gold" href="/contact">{t("nav.contact")}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-lg text-white">{t("footer.contact")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {wa && <li><a className="inline-flex items-center gap-2 hover:text-gold" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle className="size-4" />{t("footer.whatsapp")}</a></li>}
            {siteConfig.phone && <li><a className="inline-flex items-center gap-2 hover:text-gold" href={`tel:${siteConfig.phone}`}><Phone className="size-4" />{siteConfig.phone}</a></li>}
            {siteConfig.email && <li><a className="inline-flex items-center gap-2 hover:text-gold" href={`mailto:${siteConfig.email}`}><Mail className="size-4" />{siteConfig.email}</a></li>}
            {!wa && !siteConfig.phone && !siteConfig.email && <li className="text-white/50">{t("footer.useForm")}</li>}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:px-6">
          <p>{t("footer.rights", { year: new Date().getFullYear(), title: siteConfig.title })}</p>
          <Link href="/admin/login" className="hover:text-gold">{t("footer.admin")}</Link>
        </div>
      </div>
    </footer>
  );
}
