import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";

/** Returns the signed-in admin or null. Verifies membership in public.admin_users via RLS-safe RPC. */
export async function getAdmin() {
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return null;
    const { data: isAdmin } = await supabase.rpc("is_admin");
    return isAdmin === true ? { user: data.user, supabase } : null;
  } catch {
    return null;
  }
}

/** For pages/layouts: redirect to login when not an authorised admin. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
