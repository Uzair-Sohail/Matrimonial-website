"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Check, Trash2 } from "lucide-react";
import { useT } from "@/lib/i18n/client";
import { deleteInquiry, markInquiryRead } from "@/lib/actions/rishta";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/components/ui/toast";

export function InquiryActions({ id, isRead }: { id: string; isRead: boolean }) {
  const t = useT();
  const router = useRouter();
  const toast = useToast();
  const [pending, start] = useTransition();
  const [confirm, setConfirm] = useState(false);
  const run = (fn: () => ReturnType<typeof deleteInquiry>) =>
    start(async () => {
      const res = await fn();
      if (res.ok) { if (res.message) toast.success(res.message); setConfirm(false); router.refresh(); } else toast.error(res.error);
    });
  return (
    <div className="flex gap-2">
      <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => markInquiryRead(id, !isRead))}><Check className="size-4" />{isRead ? t("ai.markUnread") : t("ai.markRead")}</Button>
      <Button size="sm" variant="ghost" disabled={pending} onClick={() => setConfirm(true)} aria-label={t("common.delete")}><Trash2 className="size-4" /></Button>
      <ConfirmDialog open={confirm} busy={pending} title={t("ai.deleteTitle")} description={t("ai.deleteText")} onCancel={() => setConfirm(false)} onConfirm={() => run(() => deleteInquiry(id))} />
    </div>
  );
}
