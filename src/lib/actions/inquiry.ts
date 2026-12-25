"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { getPublicClient } from "@/lib/supabase/public";
import { getT } from "@/lib/i18n";
import { inquirySchemaFor, type InquiryValues } from "@/lib/validations/rishta";
import { isUuid } from "@/lib/utils/format";
import type { ActionResult } from "@/types";

export async function submitInquiry(values: InquiryValues): Promise<ActionResult> {
  const { t } = await getT();
  const parsed = inquirySchemaFor(t).safeParse(values);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? t("v.invalid") };
  // Honeypot filled: pretend success.
  if (parsed.data.website) return { ok: true, message: t("inq.sent") };

  const db = getPublicClient();
  if (!db) return { ok: false, error: t("inq.notConfigured") };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const ipHash = createHash("sha256").update(`nikah-rishta:${ip}`).digest("hex");
  const d = parsed.data;

  const { data, error } = await db.rpc("submit_inquiry", {
    p_name: d.name,
    p_email: d.email ?? "",
    p_phone: d.phone ?? "",
    p_message: d.message,
    p_rishta_id: d.rishtaId && isUuid(d.rishtaId) ? d.rishtaId : null,
    p_ip_hash: ipHash,
  });
  if (error) return { ok: false, error: t("inq.failed") };
  if (data === "rate_limited") return { ok: false, error: t("inq.rateLimited") };
  if (data !== "ok") return { ok: false, error: t("inq.failed") };
  return { ok: true, message: t("inq.sent") };
}
