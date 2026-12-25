import Link from "next/link";
import { ArrowRight, Mars, Venus, Briefcase, GraduationCap, MapPin, Ruler, Users } from "lucide-react";
import type { Rishta } from "@/types";
import { formatHeight, shortId } from "@/lib/utils/format";
import { getT } from "@/lib/i18n";

export async function GenderMark({ gender }: { gender: Rishta["gender"] }) {
  const { t } = await getT();
  const male = gender === "Male";
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-white shadow-md ${male ? "bg-[#2f5fd0] shadow-[#2f5fd0]/30" : "bg-burgundy shadow-burgundy/30"}`}>
      {male ? <Mars className="size-4" strokeWidth={2.5} /> : <Venus className="size-4" strokeWidth={2.5} />}
      {t(`gender.${gender}`)}
    </span>
  );
}

export async function RishtaCard({ r }: { r: Rishta }) {
  const { t } = await getT();
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-burgundy/10 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-burgundy/50">
      <div className="pointer-events-none absolute -end-10 -top-10 size-32 rounded-full bg-brand opacity-[0.10]" aria-hidden />
      <div className="relative flex items-start justify-between p-5 pb-3">
        <div>
          <GenderMark gender={r.gender} />
          <p className="mt-3 font-serif text-4xl font-semibold leading-none text-brand">{r.age}<span className="ms-1 text-base font-medium text-ink/50">{t("common.yrs")}</span></p>
        </div>
        <span dir="ltr" className="rounded-md border border-burgundy/20 px-2 py-0.5 text-[11px] tracking-wider text-ink/50">#{shortId(r.id)}</span>
      </div>
      <dl className="relative flex-1 space-y-2.5 px-5 pb-5 text-sm">
        <Row icon={<Ruler className="size-4" />} label={t("card.height")} value={formatHeight(r.height_inches)} />
        <Row icon={<Users className="size-4" />} label={t("card.caste")} value={r.caste} />
        <Row icon={<MapPin className="size-4" />} label={t("card.city")} value={r.city} />
        {r.education && <Row icon={<GraduationCap className="size-4" />} label={t("card.education")} value={r.education} />}
        {r.profession && <Row icon={<Briefcase className="size-4" />} label={t("card.profession")} value={r.profession} />}
      </dl>
      <Link href={`/rishtas/${r.id}`} className="relative flex items-center justify-between border-t border-burgundy/10 bg-ivory-deep px-5 py-3.5 text-sm font-medium text-burgundy transition-colors group-hover:bg-brand group-hover:text-white">
        {t("common.viewDetails")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
      </Link>
    </article>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <dt className="mt-0.5 text-burgundy" title={label}>{icon}<span className="sr-only">{label}</span></dt>
      <dd className="min-w-0 flex-1 truncate text-ink/85" title={value}>{value}</dd>
    </div>
  );
}
