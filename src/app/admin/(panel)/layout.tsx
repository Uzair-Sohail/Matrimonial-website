import { requireAdmin } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/sidebar";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { user, supabase } = await requireAdmin();
  const { count } = await supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("is_read", false);
  return (
    <div className="min-h-screen bg-ivory">
      <AdminSidebar email={user.email ?? ""} unread={count ?? 0} />
      <main className="px-4 py-8 sm:px-8 lg:ms-64">{children}</main>
    </div>
  );
}
