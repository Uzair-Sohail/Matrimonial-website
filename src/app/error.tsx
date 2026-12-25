"use client";

import { useT } from "@/lib/i18n/client";
import { TriangleAlert } from "lucide-react";
import { EmptyState } from "@/components/ui/states";
import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  const t = useT();
  return (
    <div className="mx-auto max-w-2xl px-4 py-24">
      <EmptyState icon={<TriangleAlert className="size-7" />} title={t("err.title")} text={t("err.text")}
        action={<Button onClick={reset}>{t("err.retry")}</Button>} />
    </div>
  );
}
