import type { Gender } from "@/types";

export type SortKey = "newest" | "oldest" | "age_asc" | "age_desc";

export interface RishtaFilters {
  gender?: Gender;
  minAge?: number;
  maxAge?: number;
  minHeight?: number;
  maxHeight?: number;
  city?: string;
  caste?: string;
  q?: string;
  sort: SortKey;
  page: number;
}

type Params = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const int = (v: string | undefined) => {
  if (!v) return undefined;
  const n = parseInt(v, 10);
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

export function parseFilters(params: Params, forceGender?: Gender): RishtaFilters {
  const g = first(params.gender);
  const sort = first(params.sort);
  return {
    gender: forceGender ?? (g === "Male" || g === "Female" ? g : undefined),
    minAge: int(first(params.minAge)),
    maxAge: int(first(params.maxAge)),
    minHeight: int(first(params.minHeight)),
    maxHeight: int(first(params.maxHeight)),
    city: first(params.city)?.trim() || undefined,
    caste: first(params.caste)?.trim() || undefined,
    q: first(params.q)?.trim().slice(0, 80) || undefined,
    sort: sort === "oldest" || sort === "age_asc" || sort === "age_desc" ? sort : "newest",
    page: int(first(params.page)) ?? 1,
  };
}

/** Remove characters that have meaning in PostgREST filter strings / LIKE patterns. */
export const sanitizeSearch = (s: string) => s.replace(/[,()%_\\*]/g, " ").trim();

/** Height options (inches) for filter selects: 4'0" … 7'0". */
export const HEIGHT_OPTIONS = Array.from({ length: 37 }, (_, i) => 48 + i);
