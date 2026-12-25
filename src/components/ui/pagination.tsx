import Link from "next/link";
import { getT } from "@/lib/i18n";
import { ChevronLeft, ChevronRight } from "lucide-react";

export async function Pagination({ page, totalPages, basePath, params }: {
  page: number; totalPages: number; basePath: string; params: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;
  const { t } = await getT();
  const href = (p: number) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => v && k !== "page" && sp.set(k, v));
    if (p > 1) sp.set("page", String(p));
    const s = sp.toString();
    return s ? `${basePath}?${s}` : basePath;
  };
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1);
  const cell = "grid size-10 place-items-center rounded-full text-sm transition-colors";
  return (
    <nav aria-label={t("common.pagination")} className="mt-10 flex items-center justify-center gap-1.5">
      {page > 1 ? <Link href={href(page - 1)} aria-label={t("common.prev")} className={`${cell} border border-ink/15 hover:bg-white`}><ChevronLeft className="size-4 rtl:rotate-180" /></Link> : null}
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-1.5">
          {i > 0 && p - pages[i - 1] > 1 && <span className="text-ink/40">…</span>}
          <Link href={href(p)} aria-current={p === page ? "page" : undefined}
            className={`${cell} ${p === page ? "bg-burgundy text-white" : "border border-ink/15 hover:bg-white"}`}>{p}</Link>
        </span>
      ))}
      {page < totalPages ? <Link href={href(page + 1)} aria-label={t("common.next")} className={`${cell} border border-ink/15 hover:bg-white`}><ChevronRight className="size-4 rtl:rotate-180" /></Link> : null}
    </nav>
  );
}
