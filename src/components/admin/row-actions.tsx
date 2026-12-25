"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Eye, EyeOff, Pencil, Trash2, ExternalLink } from "lucide-react";
import { useT } from "@/lib/i18n/client";
import { deleteRishta, setPublished } from "@/lib/actions/rishta";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/components/ui/toast";

const btn = "grid size-8 place-items-center rounded-lg text-ink/60 transition-colors hover:bg-burgundy/10 hover:text-burgundy disabled:opacity-40";

export function RowActions({ id, published }: { id: string; published: boolean }) {
  const t = useT();
  const router = useRouter();
  const toast = useToast();
  const [pending, start] = useTransition();
  const [confirm, setConfirm] = useState(false);

  const run = (fn: () => ReturnType<typeof deleteRishta>) =>
    start(async () => {
      const res = await fn();
      if (res.ok) { toast.success(res.message ?? t("form.saved")); setConfirm(false); router.refresh(); }
      else toast.error(res.error);
    });

  return (
    <div className="flex items-center gap-0.5">
      {published ? (
        <Link href={`/rishtas/${id}`} target="_blank" className={btn} aria-label={t("man.viewPublic")} title={t("man.view")}><ExternalLink className="size-4" /></Link>
      ) : (
        <Link href={`/admin/rishtas/edit/${id}`} className={btn} aria-label={t("man.view")} title={t("man.view")}><Eye className="size-4" /></Link>
      )}
      <Link href={`/admin/rishtas/edit/${id}`} className={btn} aria-label={t("man.edit")} title={t("man.edit")}><Pencil className="size-4" /></Link>
      <button className={btn} disabled={pending} onClick={() => run(() => setPublished(id, !published))} aria-label={published ? t("man.unpublish") : t("man.publish")} title={published ? t("man.unpublish") : t("man.publish")}>
        {published ? <EyeOff className="size-4" /> : <Eye className="size-4 text-olive" />}
      </button>
      <button className={btn} disabled={pending} onClick={() => setConfirm(true)} aria-label={t("man.delete")} title={t("man.delete")}><Trash2 className="size-4" /></button>
      <ConfirmDialog open={confirm} busy={pending} title={t("man.confirmTitle")} description={t("man.confirmText")}
        onCancel={() => setConfirm(false)} onConfirm={() => run(() => deleteRishta(id))} />
    </div>
  );
}
