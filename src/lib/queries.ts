import { getPublicClient } from "@/lib/supabase/public";
import { ADMIN_PAGE_SIZE, PAGE_SIZE } from "@/lib/config";
import { sanitizeSearch, type RishtaFilters } from "@/lib/utils/filters";
import type { AdminRishta, Inquiry, Rishta } from "@/types";
import type { SupabaseClient } from "@supabase/supabase-js";

const PUBLIC_COLUMNS =
  "id,gender,age,height_inches,caste,city,family_members,family_details,education,profession,is_published,created_at,updated_at";

const empty = { items: [] as Rishta[], total: 0 };

/* ------------------------------ public ------------------------------ */

export async function listPublicRishtas(f: RishtaFilters) {
  const db = getPublicClient();
  if (!db) return empty;

  let q = db.from("rishtas").select(PUBLIC_COLUMNS, { count: "exact" }).eq("is_published", true);
  if (f.gender) q = q.eq("gender", f.gender);
  if (f.minAge) q = q.gte("age", f.minAge);
  if (f.maxAge) q = q.lte("age", f.maxAge);
  if (f.minHeight) q = q.gte("height_inches", f.minHeight);
  if (f.maxHeight) q = q.lte("height_inches", f.maxHeight);
  if (f.city) q = q.ilike("city", sanitizeSearch(f.city));
  if (f.caste) q = q.ilike("caste", sanitizeSearch(f.caste));
  if (f.q) {
    const s = sanitizeSearch(f.q);
    if (s) q = q.or(["city", "caste", "education", "profession", "family_details"].map((c) => `${c}.ilike.%${s}%`).join(","));
  }
  q =
    f.sort === "oldest" ? q.order("created_at", { ascending: true })
    : f.sort === "age_asc" ? q.order("age", { ascending: true }).order("created_at", { ascending: false })
    : f.sort === "age_desc" ? q.order("age", { ascending: false }).order("created_at", { ascending: false })
    : q.order("created_at", { ascending: false });

  const from = (f.page - 1) * PAGE_SIZE;
  const { data, count, error } = await q.range(from, from + PAGE_SIZE - 1);
  if (error) {
    console.error("listPublicRishtas", error.message);
    return empty;
  }
  return { items: (data ?? []) as Rishta[], total: count ?? 0 };
}

export async function getPublicRishta(id: string): Promise<Rishta | null> {
  const db = getPublicClient();
  if (!db) return null;
  const { data } = await db.from("rishtas").select(PUBLIC_COLUMNS).eq("id", id).eq("is_published", true).maybeSingle();
  return (data as Rishta) ?? null;
}

export async function getPublicStats() {
  const db = getPublicClient();
  if (!db) return { total: 0, male: 0, female: 0 };
  const { data } = await db.rpc("public_stats");
  const r = Array.isArray(data) ? data[0] : data;
  return { total: Number(r?.total ?? 0), male: Number(r?.male ?? 0), female: Number(r?.female ?? 0) };
}

export async function getRecentRishtas(limit = 6) {
  const db = getPublicClient();
  if (!db) return [] as Rishta[];
  const { data } = await db
    .from("rishtas").select(PUBLIC_COLUMNS).eq("is_published", true)
    .order("created_at", { ascending: false }).limit(limit);
  return (data ?? []) as Rishta[];
}

/** Distinct cities and castes among published profiles, for filter dropdowns. */
export async function getFilterOptions(gender?: string) {
  const db = getPublicClient();
  if (!db) return { cities: [] as string[], castes: [] as string[] };
  let q = db.from("rishtas").select("city,caste").eq("is_published", true).limit(1000);
  if (gender) q = q.eq("gender", gender);
  const { data } = await q;
  const uniq = (k: "city" | "caste") =>
    [...new Map((data ?? []).map((r) => [r[k].toLowerCase(), r[k]])).values()].sort((a, b) => a.localeCompare(b));
  return { cities: uniq("city"), castes: uniq("caste") };
}

export async function getAllPublishedIds() {
  const db = getPublicClient();
  if (!db) return [] as { id: string; updated_at: string }[];
  const { data } = await db.from("rishtas").select("id,updated_at").eq("is_published", true).limit(5000);
  return data ?? [];
}

/* ------------------------------ admin (pass an authenticated client) ------------------------------ */

export interface AdminFilters { q?: string; gender?: string; city?: string; status?: string; page: number }

export async function listAdminRishtas(db: SupabaseClient, f: AdminFilters) {
  let q = db.from("rishtas").select(PUBLIC_COLUMNS, { count: "exact" });
  if (f.gender === "Male" || f.gender === "Female") q = q.eq("gender", f.gender);
  if (f.city) q = q.ilike("city", sanitizeSearch(f.city));
  if (f.status === "published") q = q.eq("is_published", true);
  if (f.status === "draft") q = q.eq("is_published", false);
  if (f.q) {
    const s = sanitizeSearch(f.q);
    if (s) q = q.or(["city", "caste", "education", "profession"].map((c) => `${c}.ilike.%${s}%`).join(","));
  }
  const from = (f.page - 1) * ADMIN_PAGE_SIZE;
  const { data, count, error } = await q.order("created_at", { ascending: false }).range(from, from + ADMIN_PAGE_SIZE - 1);
  if (error) console.error("listAdminRishtas", error.message);
  return { items: (data ?? []) as Rishta[], total: count ?? 0 };
}

export async function getAdminRishta(db: SupabaseClient, id: string): Promise<AdminRishta | null> {
  const { data } = await db.from("rishtas").select(PUBLIC_COLUMNS).eq("id", id).maybeSingle();
  if (!data) return null;
  const { data: contact } = await db.rpc("admin_get_contact", { p_id: id });
  return { ...(data as Rishta), contact_number: (contact as string) ?? "" };
}

export async function getAdminStats(db: SupabaseClient) {
  const count = async (apply: (q: ReturnType<typeof base>) => unknown) => {
    const { count } = (await apply(base())) as { count: number | null };
    return count ?? 0;
  };
  const base = () => db.from("rishtas").select("id", { count: "exact", head: true });
  const [total, male, female, published, unread] = await Promise.all([
    count((q) => q),
    count((q) => q.eq("gender", "Male")),
    count((q) => q.eq("gender", "Female")),
    count((q) => q.eq("is_published", true)),
    db.from("inquiries").select("id", { count: "exact", head: true }).eq("is_read", false).then((r) => r.count ?? 0),
  ]);
  return { total, male, female, published, unpublished: total - published, unread };
}

export async function getAdminCities(db: SupabaseClient) {
  const { data } = await db.from("rishtas").select("city").limit(2000);
  return [...new Set((data ?? []).map((r) => r.city as string))].sort((a, b) => a.localeCompare(b));
}

export async function listInquiries(db: SupabaseClient) {
  const { data } = await db.from("inquiries").select("id,name,email,phone,message,rishta_id,is_read,created_at")
    .order("created_at", { ascending: false }).limit(100);
  return (data ?? []) as Inquiry[];
}
