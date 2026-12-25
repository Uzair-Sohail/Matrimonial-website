import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { getT } from "@/lib/i18n";
import { getPublicRishta } from "@/lib/queries";
import { siteConfig, whatsappLink } from "@/lib/config";
import { formatDate, formatHeight, isUuid, shortId } from "@/lib/utils/format";
import { GenderMark } from "@/components/rishtas/rishta-card";
import { buttonClass } from "@/components/ui/button";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { t } = await getT();
  const r = isUuid(id) ? await getPublicRishta(id) : null;
  if (!r) return { title: t("d.notFound"), robots: { index: false } };
  const g = t(`gender.${r.gender}`);
  const title = t("d.metaTitle", { gender: g, age: r.age, city: r.city });
  const description = t("d.metaDesc", { caste: r.caste, gender: g, age: r.age, height: formatHeight(r.height_inches), city: r.city });
  return { title, description, alternates: { canonical: `/rishtas/${id}` }, openGraph: { title, description, url: `${siteConfig.url}/rishtas/${id}` } };
}

export default async function RishtaDetail({ params }: Props) {
  const { id } = await params;
  const { t, locale } = await getT();
  if (!isUuid(id)) notFound();
  const r = await getPublicRishta(id);
  if (!r) notFound();

  const ref = shortId(r.id);
  const wa = whatsappLink(t("d.waMessage", { ref, url: `${siteConfig.url}/rishtas/${r.id}` }));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link href={r.gender === "Male" ? "/rishtas/male" : "/rishtas/female"} className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-burgundy">
        <ArrowLeft className="size-4 rtl:rotate-180" /> {t("d.back", { gender: t(`gender.${r.gender}`) })}
      </Link>

      <header className="relative mt-6 overflow-hidden rounded-3xl bg-brand p-8 text-white sm:p-10">
        <div className="pattern-islamic absolute inset-0 opacity-[0.12] invert" aria-hidden />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <GenderMark gender={r.gender} />
            <h1 className="mt-4 text-5xl font-semibold sm:text-6xl">{r.age} <span className="text-2xl text-white/70">{t("common.years")}</span></h1>
            <p className="mt-2 text-white/90">{r.caste} · {r.city}</p>
          </div>
          <div className="text-end text-sm text-white/80">
            <p>{t("d.reference")} <span dir="ltr" className="font-semibold text-white">#{ref}</span></p>
            <p>{t("d.listed")} {formatDate(r.created_at, locale)}</p>
          </div>
        </div>
      </header>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Section title={t("d.basic")} items={[[t("d.gender"), t(`gender.${r.gender}`)], [t("d.age"), `${r.age} ${t("common.years")}`], [t("d.height"), formatHeight(r.height_inches)]]} />
        <Section title={t("d.personal")} items={[[t("d.caste"), r.caste], [t("d.city"), r.city], [t("d.education"), r.education], [t("d.profession"), r.profession]]} />
      </div>
      <section className="mt-6 rounded-2xl border border-burgundy/15 bg-white p-6 shadow-soft sm:p-8" aria-labelledby="fam">
        <h2 id="fam" className="text-3xl font-semibold text-burgundy">{t("d.family")}</h2>
        <p className="mt-4 text-sm text-ink/60">{t("d.members")}: <span className="font-semibold text-ink">{r.family_members}</span></p>
        <p className="mt-3 whitespace-pre-line leading-relaxed text-ink/85">{r.family_details}</p>
      </section>

      <section className="mt-8 rounded-2xl border border-burgundy/30 bg-ivory-deep p-6 text-center sm:p-8">
        <h2 className="text-3xl font-semibold text-burgundy">{t("d.interested")}</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-ink/70">{t("d.privacy", { ref })}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("olive", "lg")}><MessageCircle className="size-5" />{t("d.contact")}</a>}
          <Link href={`/contact?rishta=${r.id}`} className={buttonClass(wa ? "outline" : "primary", "lg")}>{wa ? t("d.inquiry") : t("d.contact")}</Link>
        </div>
      </section>
    </div>
  );
}

function Section({ title, items }: { title: string; items: [string, string | null][] }) {
  return (
    <section className="rounded-2xl border border-burgundy/15 bg-white p-6 shadow-soft sm:p-8" aria-label={title}>
      <h2 className="text-3xl font-semibold text-burgundy">{title}</h2>
      <dl className="mt-4 divide-y divide-ink/10">
        {items.filter(([, v]) => v).map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-ink/55">{k}</dt><dd className="text-end font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
