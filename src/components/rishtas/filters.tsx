import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { Field, Input, Select } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { HEIGHT_OPTIONS, type RishtaFilters } from "@/lib/utils/filters";
import { formatHeight } from "@/lib/utils/format";
import { getT } from "@/lib/i18n";

/** Server-rendered GET form: works without JS, shareable URLs. */
export async function Filters({ basePath, filters, cities, castes, showGender }: {
  basePath: string; filters: RishtaFilters; cities: string[]; castes: string[]; showGender: boolean;
}) {
  const { t } = await getT();
  const active = Boolean(filters.q || filters.city || filters.caste || filters.minAge || filters.maxAge || filters.minHeight || filters.maxHeight || (showGender && filters.gender) || filters.sort !== "newest");
  const heights = (label: string) => (
    <>
      <option value="">{label}</option>
      {HEIGHT_OPTIONS.map((h) => <option key={h} value={h}>{formatHeight(h)}</option>)}
    </>
  );
  return (
    <form action={basePath} method="get" role="search" aria-label={t("f.aria")} className="rounded-2xl border border-burgundy/15 bg-white p-4 shadow-soft sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/40" aria-hidden />
          <Input name="q" type="search" defaultValue={filters.q} placeholder={t("f.search")} aria-label={t("f.searchLabel")} className="ps-10" />
        </div>
        <Select name="sort" defaultValue={filters.sort} aria-label={t("f.sort")} className="sm:w-48">
          <option value="newest">{t("f.newest")}</option>
          <option value="oldest">{t("f.oldest")}</option>
          <option value="age_asc">{t("f.ageAsc")}</option>
          <option value="age_desc">{t("f.ageDesc")}</option>
        </Select>
      </div>
      <details className="group mt-4" open={active}>
        <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-burgundy">
          <SlidersHorizontal className="size-4" /> {t("f.more")}
        </summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {showGender && (
            <Field label={t("f.gender")} htmlFor="f-gender">
              <Select id="f-gender" name="gender" defaultValue={filters.gender ?? ""}>
                <option value="">{t("f.all")}</option><option value="Male">{t("gender.Male")}</option><option value="Female">{t("gender.Female")}</option>
              </Select>
            </Field>
          )}
          <Field label={t("f.city")} htmlFor="f-city">
            <Select id="f-city" name="city" defaultValue={filters.city ?? ""}>
              <option value="">{t("f.allCities")}</option>
              {cities.map((c) => <option key={c}>{c}</option>)}
            </Select>
          </Field>
          <Field label={t("f.caste")} htmlFor="f-caste">
            <Select id="f-caste" name="caste" defaultValue={filters.caste ?? ""}>
              <option value="">{t("f.allCastes")}</option>
              {castes.map((c) => <option key={c}>{c}</option>)}
            </Select>
          </Field>
          <Field label={t("f.age")}>
            <div className="flex gap-2">
              <Input name="minAge" type="number" min={18} max={100} placeholder={t("f.min")} defaultValue={filters.minAge} aria-label={t("f.minAge")} />
              <Input name="maxAge" type="number" min={18} max={100} placeholder={t("f.max")} defaultValue={filters.maxAge} aria-label={t("f.maxAge")} />
            </div>
          </Field>
          <Field label={t("f.height")} className="sm:col-span-2">
            <div className="flex gap-2">
              <Select name="minHeight" defaultValue={String(filters.minHeight ?? "")} aria-label={t("f.minHeight")}>{heights(t("f.minHeight"))}</Select>
              <Select name="maxHeight" defaultValue={String(filters.maxHeight ?? "")} aria-label={t("f.maxHeight")}>{heights(t("f.maxHeight"))}</Select>
            </div>
          </Field>
        </div>
      </details>
      <div className="mt-5 flex items-center gap-3">
        <Button type="submit"><Search className="size-4" />{t("f.apply")}</Button>
        {active && <Link href={basePath} className="text-sm text-ink/60 underline-offset-4 hover:text-burgundy hover:underline">{t("common.clearFilters")}</Link>}
      </div>
    </form>
  );
}
