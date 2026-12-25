"use server";

import { revalidatePath } from "next/cache";
import { getAdmin } from "@/lib/auth";
import { isUuid } from "@/lib/utils/format";
import { getT } from "@/lib/i18n";
import { rishtaSchemaFor, toRow, type RishtaFormValues } from "@/lib/validations/rishta";
import type { ActionResult } from "@/types";


function refresh() {
  ["/", "/rishtas", "/rishtas/male", "/rishtas/female", "/admin/dashboard", "/admin/rishtas"].forEach((p) => revalidatePath(p));
  revalidatePath("/rishtas/[id]", "page");
}

export async function createRishta(values: RishtaFormValues): Promise<ActionResult> {
  const admin = await getAdmin();
  const { t } = await getT();
  if (!admin) return { ok: false, error: t("a.denied") };
  const parsed = rishtaSchemaFor(t).safeParse(values);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? t("v.invalid") };
  const { error } = await admin.supabase.from("rishtas").insert(toRow(parsed.data));
  if (error) return { ok: false, error: error.message };
  refresh();
  return { ok: true, message: t("a.added") };
}

export async function updateRishta(id: string, values: RishtaFormValues): Promise<ActionResult> {
  const admin = await getAdmin();
  const { t } = await getT();
  if (!admin) return { ok: false, error: t("a.denied") };
  if (!isUuid(id)) return { ok: false, error: t("a.invalidId") };
  const parsed = rishtaSchemaFor(t).safeParse(values);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? t("v.invalid") };
  const { error } = await admin.supabase.from("rishtas").update(toRow(parsed.data)).eq("id", id);
  if (error) return { ok: false, error: error.message };
  refresh();
  return { ok: true, message: t("a.updated") };
}

export async function deleteRishta(id: string): Promise<ActionResult> {
  const admin = await getAdmin();
  const { t } = await getT();
  if (!admin) return { ok: false, error: t("a.denied") };
  if (!isUuid(id)) return { ok: false, error: t("a.invalidId") };
  const { error } = await admin.supabase.from("rishtas").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  refresh();
  return { ok: true, message: t("a.deleted") };
}

export async function setPublished(id: string, published: boolean): Promise<ActionResult> {
  const admin = await getAdmin();
  const { t } = await getT();
  if (!admin) return { ok: false, error: t("a.denied") };
  if (!isUuid(id)) return { ok: false, error: t("a.invalidId") };
  const { error } = await admin.supabase.from("rishtas").update({ is_published: published }).eq("id", id);
  if (error) return { ok: false, error: error.message };
  refresh();
  return { ok: true, message: published ? t("a.published") : t("a.unpublished") };
}

export async function markInquiryRead(id: string, read: boolean): Promise<ActionResult> {
  const admin = await getAdmin();
  const { t } = await getT();
  if (!admin) return { ok: false, error: t("a.denied") };
  if (!isUuid(id)) return { ok: false, error: t("a.invalidId") };
  const { error } = await admin.supabase.from("inquiries").update({ is_read: read }).eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/inquiries");
  revalidatePath("/admin/dashboard");
  return { ok: true };
}

export async function deleteInquiry(id: string): Promise<ActionResult> {
  const admin = await getAdmin();
  const { t } = await getT();
  if (!admin) return { ok: false, error: t("a.denied") };
  if (!isUuid(id)) return { ok: false, error: t("a.invalidId") };
  const { error } = await admin.supabase.from("inquiries").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/inquiries");
  revalidatePath("/admin/dashboard");
  return { ok: true, message: t("a.inqDeleted") };
}
