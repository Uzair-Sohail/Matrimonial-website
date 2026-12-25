import type { Metadata } from "next";
import { getT } from "@/lib/i18n";
import Link from "next/link";
import { CheckCircle2, EyeOff, Inbox, List, Mars, Venus } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getAdminStats, listAdminRishtas } from "@/lib/queries";
import { formatDate, formatHeight, shortId } from "@/lib/utils/format";
import { GenderMark } from "@/components/rishtas/rishta-card";
import { buttonClass } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("a.nav.dashboard") };
}

export default async function Dashboard() {
  const { t, locale } = await getT();
  const { supabase } = await requireAdmin();
  const [stats, recent] = await Promise.all([getAdminStats(supabase), listAdminRishtas(supabase, { page: 1 })]);
  const cards = [
    { label: t("dash.total"), value: stats.total, icon: List, tone: "text-burgundy" },
    { label: t("dash.male"), value: stats.male, icon: Mars, tone: "text-olive" },
    { label: t("dash.female"), value: stats.female, icon: Venus, tone: "text-burgundy" },
    { label: t("dash.published"), value: stats.published, icon: CheckCircle2, tone: "text-olive" },
    { label: t("dash.unpublished"), value: stats.unpublished, icon: EyeOff, tone: "text-ink/60" },
    { label: t("dash.unread"), value: stats.unread, icon: Inbox, tone: "text-burgundy" },
  ];
  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-4xl font-semibold text-burgundy">{t("a.nav.dashboard")}</h1><p className="text-sm text-ink/60">{t("dash.greet")}</p></div>
        <Link href="/admin/rishtas/add" className={buttonClass()}>{t("form.add")}</Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {cards.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="rounded-2xl border border-burgundy/15 bg-white p-5 shadow-soft">
            <Icon className={`size-5 ${tone}`} />
            <p className="mt-3 font-serif text-4xl font-semibold text-ink">{value}</p>
            <p className="text-xs uppercase tracking-wider text-ink/55">{label}</p>
          </div>
        ))}
      </div>
      <section className="mt-10" aria-labelledby="recent">
        <h2 id="recent" className="text-2xl font-semibold text-burgundy">{t("dash.recent")}</h2>
        {recent.items.length === 0 ? (
          <div className="mt-4"><EmptyState title={t("dash.emptyTitle")} text={t("dash.emptyText")} action={<Link href="/admin/rishtas/add" className={buttonClass()}>{t("form.add")}</Link>} /></div>
        ) : (
          <ul className="mt-4 divide-y divide-ink/10 overflow-hidden rounded-2xl border border-burgundy/15 bg-white shadow-soft">
            {recent.items.slice(0, 6).map((r) => (
              <li key={r.id}>
                <Link href={`/admin/rishtas/edit/${r.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5 text-sm transition-colors hover:bg-ivory">
                  <span dir="ltr" className="w-20 font-mono text-xs text-ink/50">#{shortId(r.id)}</span>
                  <GenderMark gender={r.gender} />
                  <span>{r.age} {t("common.yrs")} · {formatHeight(r.height_inches)} · {r.caste} · {r.city}</span>
                  <span className="ms-auto text-xs text-ink/50">{r.is_published ? t("dash.published") : t("dash.draft")} · {formatDate(r.created_at, locale)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
