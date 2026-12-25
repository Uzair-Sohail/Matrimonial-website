import Link from "next/link";
import { Heart, HeartHandshake, MessageCircle, Search, ShieldCheck, Sparkles, Users, UserCheck, Home as HomeIcon, ArrowRight } from "lucide-react";
import { getT } from "@/lib/i18n";
import { getPublicStats, getRecentRishtas } from "@/lib/queries";
import { siteConfig, whatsappLink } from "@/lib/config";
import { Bismillah, SectionHeading } from "@/components/public/ornaments";
import { RishtaCard } from "@/components/rishtas/rishta-card";
import { buttonClass } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";

const values = [
  { icon: Sparkles, k: "v1" }, { icon: Users, k: "v2" }, { icon: ShieldCheck, k: "v3" }, { icon: HeartHandshake, k: "v4" },
] as const;
const steps = [
  { icon: Search, k: "s1" }, { icon: UserCheck, k: "s2" }, { icon: MessageCircle, k: "s3" }, { icon: HomeIcon, k: "s4" },
] as const;

export default async function HomePage() {
  const { t } = await getT();
  const [stats, recent] = await Promise.all([getPublicStats(), getRecentRishtas(6)]);
  const wa = whatsappLink();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white text-ink">
        <div className="pointer-events-none absolute -start-32 -top-32 size-96 rounded-full bg-burgundy/10 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -end-24 top-20 size-80 rounded-full bg-gold/20 blur-3xl" aria-hidden />
        <div className="pattern-islamic pattern-fade absolute inset-0 opacity-[0.04]" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div className="animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-burgundy">{t("home.eyebrowBrand")} · <span lang="ur" className="font-urdu tracking-normal">{siteConfig.urduTitle}</span></p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.15] sm:text-5xl">{t("home.title1")} <span className="text-brand">{t("home.title2")}</span></h1>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/rishtas/male" className={buttonClass("gold", "lg")}>{t("home.browseMale")} <ArrowRight className="size-4 rtl:rotate-180" /></Link>
              <Link href="/rishtas/female" className={buttonClass("outline", "lg", "bg-white")}>{t("home.browseFemale")} <ArrowRight className="size-4 rtl:rotate-180" /></Link>
            </div>
          </div>
          <div className="relative mx-auto hidden w-full max-w-md lg:block">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-brand p-10 pb-16 text-center text-white shadow-2xl shadow-burgundy/30">
              <div className="pattern-islamic absolute inset-0 opacity-[0.12] invert" aria-hidden />
              <Bismillah className="relative !text-3xl !text-white" />
              <div className="relative mx-auto my-5 h-px w-16 bg-white/50" />
              <p className="relative text-lg font-medium text-white/90">{t("site.tagline")}</p>
              <div className="relative mt-8 grid grid-cols-3 gap-3 text-xs font-medium">
                {[[ShieldCheck, t("home.v3t")], [Users, t("home.v2t")], [Sparkles, t("home.v1t")]].map(([I, l], i) => {
                  const Icon = I as typeof Users;
                  return <div key={i} className="rounded-2xl bg-white/15 px-2 py-3 backdrop-blur"><Icon className="mx-auto mb-1.5 size-5" />{l as string}</div>;
                })}
              </div>
            </div>
            <div className="animate-float absolute -start-10 -bottom-5 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-ink shadow-soft"><HeartHandshake className="size-5 text-burgundy" />{t("home.v4t")}</div>
            <div className="animate-float absolute -end-6 bottom-6 grid size-16 place-items-center rounded-full bg-white shadow-soft [animation-delay:-3s]"><Heart className="size-7 fill-burgundy text-burgundy" /></div>
          </div>
          <div className="lg:hidden text-center"><Bismillah className="!text-burgundy" /></div>
        </div>
      </section>

      {/* Stats */}
      <section aria-label={t("home.statsLabel")} className="relative z-10 mx-auto -mt-10 max-w-4xl px-4 sm:px-6">
        <dl className="grid grid-cols-3 divide-x divide-white/25 rounded-3xl bg-brand py-8 text-center text-white shadow-2xl shadow-burgundy/25">
          {[[t("home.statTotal"), stats.total], [t("home.statMale"), stats.male], [t("home.statFemale"), stats.female]].map(([l, n]) => (
            <div key={l} className="px-2">
              <dd className="font-serif text-4xl font-bold sm:text-5xl">{n}</dd>
              <dt className="mt-1 text-[11px] uppercase tracking-wider text-white/80 sm:text-xs">{l}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Recent */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow={t("home.recentEyebrow")} title={t("home.recentTitle")} text={t("home.recentText")} />
        <div className="mt-12">
          {recent.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{recent.map((r) => <RishtaCard key={r.id} r={r} />)}</div>
          ) : (
            <EmptyState title={t("home.recentEmpty")} text={t("home.recentEmptyText")} />
          )}
          <div className="mt-10 text-center"><Link href="/rishtas" className={buttonClass("outline", "lg")}>{t("home.viewAll")}</Link></div>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden bg-ivory-deep py-20">
        <div className="pattern-islamic absolute inset-0 opacity-[0.04]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow={t("home.valuesEyebrow")} title={t("home.valuesTitle")} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, k }) => (
              <div key={k} className="rounded-3xl border border-white bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
                <span className="grid size-12 place-items-center rounded-full bg-burgundy/10"><Icon className="size-6 text-burgundy" /></span>
                <h3 className="mt-4 text-xl font-semibold text-ink">{t(`home.${k}t`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{t(`home.${k}d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow={t("home.howEyebrow")} title={t("home.howTitle")} />
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, k }, i) => (
            <li key={k} className="relative text-center">
              <div className="mx-auto grid size-20 place-items-center rounded-full bg-burgundy/10">
                <Icon className="size-8 text-burgundy" />
              </div>
              <p className="mt-6 font-serif text-sm tracking-widest text-burgundy">{t("home.step", { n: i + 1 })}</p>
              <h3 className="mt-1 text-2xl font-semibold text-burgundy">{t(`home.${k}t`)}</h3>
              <p className="mt-2 text-sm text-ink/65">{t(`home.${k}d`)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Contact */}
      <section className="-mb-16 mt-8 bg-brand">
        <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 overflow-hidden px-4 py-14 text-center text-white sm:px-6 md:flex-row md:text-start">
          <Heart className="pointer-events-none absolute -end-6 -top-6 size-40 rotate-12 fill-white/10 text-white/10" aria-hidden />
          <div className="relative">
            <h2 className="text-3xl font-bold sm:text-4xl">{t("home.ctaTitle")}</h2>
            <p className="mt-2 max-w-lg text-white/85">{t("home.ctaText")}</p>
          </div>
          <div className="relative flex flex-col gap-3 sm:flex-row">
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "lg", "border-white")}><MessageCircle className="size-5" />{t("home.ctaWhatsapp")}</a>}
            <Link href="/contact" className={buttonClass(wa ? "olive" : "outline", "lg", wa ? "" : "border-white")}>{t("home.ctaContact")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
