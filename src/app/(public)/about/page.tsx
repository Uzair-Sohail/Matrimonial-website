import type { Metadata } from "next";
import Link from "next/link";
import { getT } from "@/lib/i18n";
import { Bismillah, Divider } from "@/components/public/ornaments";
import { PageIntro } from "@/components/rishtas/listing";
import { buttonClass } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("about.title"), description: t("about.metaDesc"), alternates: { canonical: "/about" } };
}

export default async function AboutPage() {
  const { t } = await getT();
  const principles = ["a1", "a2", "a3", "a4"] as const;
  return (
    <>
      <PageIntro eyebrow={t("about.eyebrow")} title={t("about.heading")} text={t("about.intro")} />
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Bismillah className="text-center" />
        <Divider className="my-8" />
        <p className="font-serif text-2xl leading-relaxed text-ink/90 first-letter:float-start first-letter:me-3 first-letter:text-7xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-burgundy">
          {t("about.p1")}
        </p>
        <p className="mt-6 leading-relaxed text-ink/75">
          {t("about.p2")}
        </p>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {principles.map((k) => (
            <section key={k} className="rounded-2xl border border-burgundy/15 bg-white p-6 shadow-soft">
              <h2 className="text-2xl font-semibold text-burgundy">{t(`about.${k}t`)}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{t(`about.${k}d`)}</p>
            </section>
          ))}
        </div>
        <blockquote className="mt-14 border-y border-burgundy/25 py-8 text-center">
          <p lang="ar" dir="rtl" className="font-arabic text-3xl leading-loose text-burgundy">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>
          <p className="mt-3 font-serif text-xl text-ink/75">{t("about.verseTr")}</p>
          <footer className="mt-2 text-xs uppercase tracking-widest text-burgundy">{t("about.verseRef")}</footer>
        </blockquote>
        <div className="mt-12 text-center"><Link href="/rishtas" className={buttonClass("primary", "lg")}>{t("nav.browse")}</Link></div>
      </article>
    </>
  );
}
