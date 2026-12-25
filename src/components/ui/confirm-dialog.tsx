"use client";

import { useEffect, useRef } from "react";
import { useT } from "@/lib/i18n/client";
import { Button } from "@/components/ui/button";

export function ConfirmDialog({ open, title, description, confirmLabel, busy, onConfirm, onCancel }: {
  open: boolean; title: string; description: string; confirmLabel?: string; busy?: boolean;
  onConfirm: () => void; onCancel: () => void;
}) {
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={ref} onClose={onCancel} className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-burgundy/20 bg-ivory p-0 shadow-xl">
      <div className="p-6">
        <h2 className="font-serif text-2xl font-semibold text-burgundy">{title}</h2>
        <p className="mt-2 text-sm text-ink/70">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={onCancel} disabled={busy}>{t("common.cancel")}</Button>
          <Button variant="danger" onClick={onConfirm} disabled={busy}>{busy ? t("common.working") : (confirmLabel ?? t("common.delete"))}</Button>
        </div>
      </div>
    </dialog>
  );
}
