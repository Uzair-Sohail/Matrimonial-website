"use server";

import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { getT } from "@/lib/i18n";
import { loginSchemaFor, type LoginValues } from "@/lib/validations/rishta";
import type { ActionResult } from "@/types";

export async function loginAction(values: LoginValues): Promise<ActionResult> {
  const { t } = await getT();
  const parsed = loginSchemaFor(t).safeParse(values);
  if (!parsed.success) return { ok: false, error: t("login.invalidInput") };
  let supabase;
  try {
    supabase = await createServerSupabase();
  } catch {
    return { ok: false, error: t("login.noSupabase") };
  }
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { ok: false, error: t("login.invalid") };
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (isAdmin !== true) {
    await supabase.auth.signOut();
    return { ok: false, error: t("login.notAdmin") };
  }
  return { ok: true };
}

export async function logoutAction() {
  try {
    const supabase = await createServerSupabase();
    await supabase.auth.signOut();
  } catch {}
  redirect("/admin/login");
}
