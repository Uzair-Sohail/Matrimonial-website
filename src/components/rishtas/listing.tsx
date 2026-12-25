import Link from "next/link";
import { getT } from "@/lib/i18n";
import { getFilterOptions, listPublicRishtas } from "@/lib/queries";
import { PAGE_SIZE } from "@/lib/config";
import type { RishtaFilters } from "@/lib/utils/filters";
import { Filters } from "@/components/rishtas/filters";
import { RishtaCard } from "@/components/rishtas/rishta-card";
import { Pagination } from "@/components/ui/pagination";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { buttonClass } from "@/components/ui/button";

export async function ListingSkeleton() {
  const { t } = await getT();
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label={t("common.loading")}>
      {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-72" />)}
    </div>
  );
}

export async function Listing({ filters, basePath, forceGender }: { filters: RishtaFilters; basePath: string; forceGender?: "Male" | "Female" }) {
  const { t } = await getT();
  const [{ items, total }, options] = await Promise.all([listPublicRishtas(filters), getFilterOptions(forceGender)]);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const params = {
    q: filters.q, gender: forceGender ? undefined : filters.gender, city: filters.city, caste: filters.caste,
    minAge: filters.minAge?.toString(), maxAge: filters.maxAge?.toString(),
    minHeight: filters.minHeight?.toString(), maxHeight: filters.maxHeight?.toString(),
    sort: filters.sort === "newest" ? undefined : filters.sort,
  };
  return (
    <>
      <Filters basePath={basePath} filters={filters} cities={options.cities} castes={options.castes} showGender={!forceGender} />
      <p className="mt-6 text-sm text-ink/60" aria-live="polite">{t(total === 1 ? "list.one" : "list.many", { n: total })}</p>
      {items.length === 0 ? (
        <div className="mt-4">
          <EmptyState title={t("list.emptyTitle")} text={t("list.emptyText")}
            action={<Link href={basePath} className={buttonClass("outline")}>{t("common.clearFilters")}</Link>} />
        </div>
      ) : (
        <>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((r) => <RishtaCard key={r.id} r={r} />)}</div>
          <Pagination page={Math.min(filters.page, totalPages)} totalPages={totalPages} basePath={basePath} params={params} />
        </>
      )}
    </>
  );
}

export function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden bg-ivory-deep text-ink">
      <div className="pattern-islamic pattern-fade absolute inset-0 opacity-[0.06]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-burgundy">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-ink/65">{text}</p>
      </div>
    </section>
  );
}
