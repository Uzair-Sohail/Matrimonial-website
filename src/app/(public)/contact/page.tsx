import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { getT } from "@/lib/i18n";
import { siteConfig, whatsappLink } from "@/lib/config";
import { isUuid, shortId } from "@/lib/utils/format";
import { PageIntro } from "@/components/rishtas/listing";
import { InquiryForm } from "@/components/public/inquiry-form";
import { buttonClass } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("contact.title"), description: t("contact.metaDesc"), alternates: { canonical: "/contact" } };
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ rishta?: string }> }) {
  const { t } = await getT();
  const { rishta } = await searchParams;
  const rishtaId = rishta && isUuid(rishta) ? rishta : undefined;
  const wa = whatsappLink();
  return (
    <>
      <PageIntro eyebrow={t("contact.eyebrow")} title={t("contact.heading")} text={t("contact.text")} />
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
        <section aria-label={t("contact.details")} className="space-y-4">
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("olive", "lg", "w-full")}><MessageCircle className="size-5" />{t("contact.chatWa")}</a>}
          {siteConfig.phone && (
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-4 rounded-2xl border border-burgundy/15 bg-white p-5 shadow-soft transition hover:border-burgundy/50">
              <Phone className="size-6 text-burgundy" /><span><span className="block text-xs uppercase tracking-wider text-ink/50">{t("contact.phone")}</span><span className="font-medium">{siteConfig.phone}</span></span>
            </a>
          )}
          {siteConfig.email && (
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 rounded-2xl border border-burgundy/15 bg-white p-5 shadow-soft transition hover:border-burgundy/50">
              <Mail className="size-6 text-burgundy" /><span><span className="block text-xs uppercase tracking-wider text-ink/50">{t("contact.email")}</span><span className="font-medium break-all">{siteConfig.email}</span></span>
            </a>
          )}
          {!wa && !siteConfig.phone && !siteConfig.email && (
            <p className="rounded-2xl border border-dashed border-burgundy/30 p-5 text-sm text-ink/60">{t("contact.notConfigured")}</p>
          )}
          <p className="text-sm text-ink/60">{t("contact.quoteRef")}</p>
        </section>
        <section aria-label={t("contact.formTitle")} className="rounded-2xl border border-burgundy/15 bg-white p-6 shadow-soft sm:p-8">
          <h2 className="text-3xl font-semibold text-burgundy">{t("contact.formTitle")}</h2>
          <div className="mt-6">
            <InquiryForm rishtaId={rishtaId} defaultMessage={rishtaId ? t("contact.defaultMsg", { ref: shortId(rishtaId) }) : undefined} />
          </div>
        </section>
      </div>
    </>
  );
}
