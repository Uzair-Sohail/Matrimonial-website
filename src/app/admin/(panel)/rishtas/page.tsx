import type { Metadata } from "next";
import { getT } from "@/lib/i18n";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getAdminCities, listAdminRishtas } from "@/lib/queries";
import { ADMIN_PAGE_SIZE } from "@/lib/config";
import { formatDate, formatHeight, shortId } from "@/lib/utils/format";
import { RowActions } from "@/components/admin/row-actions";
import { GenderMark } from "@/components/rishtas/rishta-card";
import { Input, Select } from "@/components/ui/form";
import { Button, buttonClass } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { EmptyState } from "@/components/ui/states";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("a.nav.manage") };
}

const Status = ({ on, label }: { on: boolean; label: string }) => (
  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${on ? "bg-olive/10 text-olive" : "bg-ink/10 text-ink/60"}`}>{label}</span>
);

export default async function ManageRishtas({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { t, locale } = await getT();
  const sp = await searchParams;
  const page = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);
  const { supabase } = await requireAdmin();
  const [{ items, total }, cities] = await Promise.all([
    listAdminRishtas(supabase, { q: sp.q?.slice(0, 80), gender: sp.gender, city: sp.city, status: sp.status, page }),
    getAdminCities(supabase),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE));
  const filtered = Boolean(sp.q || sp.gender || sp.city || sp.status);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-semibold text-burgundy">{t("a.nav.manage")}</h1>
        <Link href="/admin/rishtas/add" className={buttonClass()}><Plus className="size-4" />{t("form.add")}</Link>
      </div>

      <form method="get" action="/admin/rishtas" role="search" className="mt-6 grid gap-3 rounded-2xl border border-burgundy/15 bg-white p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]">
        <Input name="q" type="search" defaultValue={sp.q} placeholder={t("man.search")} aria-label={t("f.searchLabel")} />
        <Select name="gender" defaultValue={sp.gender ?? ""} aria-label={t("f.gender")}><option value="">{t("man.allGenders")}</option><option value="Male">{t("gender.Male")}</option><option value="Female">{t("gender.Female")}</option></Select>
        <Select name="city" defaultValue={sp.city ?? ""} aria-label={t("f.city")}><option value="">{t("man.allCities")}</option>{cities.map((c) => <option key={c}>{c}</option>)}</Select>
        <Select name="status" defaultValue={sp.status ?? ""} aria-label={t("man.status")}><option value="">{t("man.anyStatus")}</option><option value="published">{t("man.statusPub")}</option><option value="draft">{t("man.statusUnpub")}</option></Select>
        <div className="flex gap-2"><Button type="submit"><Search className="size-4" />{t("man.filter")}</Button>{filtered && <Link href="/admin/rishtas" className={buttonClass("ghost")}>{t("man.clear")}</Link>}</div>
      </form>

      <p className="mt-5 text-sm text-ink/60">{t(total === 1 ? "man.record" : "man.records", { n: total })}</p>

      {items.length === 0 ? (
        <div className="mt-3"><EmptyState title={t("man.emptyTitle")} text={filtered ? t("man.emptyFiltered") : t("dash.emptyText")} action={<Link href="/admin/rishtas/add" className={buttonClass()}>{t("form.add")}</Link>} /></div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="mt-3 hidden overflow-x-auto rounded-2xl border border-burgundy/15 bg-white shadow-soft md:block">
            <table className="w-full text-start text-sm">
              <thead className="border-b border-burgundy/15 bg-ivory text-xs uppercase tracking-wider text-ink/55">
                <tr>{[t("man.id"), t("d.gender"), t("d.age"), t("d.height"), t("d.caste"), t("d.city"), t("man.status"), t("man.created"), t("man.actions")].map((h) => <th key={h} scope="col" className="whitespace-nowrap px-4 py-3 text-start font-medium">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {items.map((r) => (
                  <tr key={r.id} className="hover:bg-ivory/60">
                    <td dir="ltr" className="px-4 py-3 text-end font-mono text-xs text-ink/55">#{shortId(r.id)}</td>
                    <td className="px-4 py-3"><GenderMark gender={r.gender} /></td>
                    <td className="px-4 py-3">{r.age}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{formatHeight(r.height_inches)}</td>
                    <td className="px-4 py-3">{r.caste}</td>
                    <td className="px-4 py-3">{r.city}</td>
                    <td className="px-4 py-3"><Status on={r.is_published} label={r.is_published ? t("man.statusPub") : t("man.statusUnpub")} /></td>
                    <td className="px-4 py-3 whitespace-nowrap text-ink/60">{formatDate(r.created_at, locale)}</td>
                    <td className="px-4 py-3"><RowActions id={r.id} published={r.is_published} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Mobile cards */}
          <ul className="mt-3 space-y-3 md:hidden">
            {items.map((r) => (
              <li key={r.id} className="rounded-2xl border border-burgundy/15 bg-white p-4 shadow-soft">
                <div className="flex items-center justify-between"><GenderMark gender={r.gender} /><Status on={r.is_published} label={r.is_published ? t("man.statusPub") : t("man.statusUnpub")} /></div>
                <p className="mt-3 font-serif text-2xl font-semibold text-burgundy">{r.age} {t("common.yrs")} · {formatHeight(r.height_inches)}</p>
                <p className="text-sm text-ink/70">{r.caste} · {r.city}</p>
                <p className="mt-1 text-xs text-ink/50"><span dir="ltr">#{shortId(r.id)}</span> · {formatDate(r.created_at, locale)}</p>
                <div className="mt-2 border-t border-ink/10 pt-2"><RowActions id={r.id} published={r.is_published} /></div>
              </li>
            ))}
          </ul>
          <Pagination page={Math.min(page, totalPages)} totalPages={totalPages} basePath="/admin/rishtas" params={{ q: sp.q, gender: sp.gender, city: sp.city, status: sp.status }} />
        </>
      )}
    </div>
  );
}
