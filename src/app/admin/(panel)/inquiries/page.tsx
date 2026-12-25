import type { Metadata } from "next";
import { getT } from "@/lib/i18n";
import Link from "next/link";
import { Inbox } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { listInquiries } from "@/lib/queries";
import { formatDate, shortId } from "@/lib/utils/format";
import { InquiryActions } from "@/components/admin/inquiry-actions";
import { EmptyState } from "@/components/ui/states";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("ai.title") };
}

export default async function InquiriesPage() {
  const { t, locale } = await getT();
  const { supabase } = await requireAdmin();
  const items = await listInquiries(supabase);
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-4xl font-semibold text-burgundy">{t("ai.title")}</h1>
      {items.length === 0 ? <EmptyState icon={<Inbox className="size-7" />} title={t("ai.emptyTitle")} text={t("ai.emptyText")} /> : (
        <ul className="space-y-4">
          {items.map((i) => (
            <li key={i.id} className={`rounded-2xl border bg-white p-5 shadow-soft ${i.is_read ? "border-ink/10" : "border-burgundy/30"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium">{i.name} {!i.is_read && <span className="ms-2 rounded-full bg-gold px-2 py-0.5 text-xs">{t("ai.new")}</span>}</p>
                <span className="text-xs text-ink/50">{formatDate(i.created_at, locale)}</span>
              </div>
              <p className="mt-1 text-sm text-ink/60">
                {[i.email && <a key="e" className="underline" href={`mailto:${i.email}`}>{i.email}</a>, i.phone && <a key="p" className="underline" href={`tel:${i.phone}`}>{i.phone}</a>]
                  .filter(Boolean).map((x, k) => <span key={k}>{k > 0 && " · "}{x}</span>)}
                {i.rishta_id && <> · <Link className="text-burgundy underline" href={`/admin/rishtas/edit/${i.rishta_id}`}>{t("ai.rishta", { ref: shortId(i.rishta_id) })}</Link></>}
              </p>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">{i.message}</p>
              <div className="mt-4"><InquiryActions id={i.id} isRead={i.is_read} /></div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
