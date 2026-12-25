"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { setLocale } from "@/lib/actions/locale";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils/cn";

/** Shows the *other* language's name; click to switch. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      aria-label={t("lang.switchLabel")}
      onClick={() => start(async () => { await setLocale(locale === "en" ? "ur" : "en"); router.refresh(); })}
      className={cn("inline-flex items-center gap-1.5 rounded-full border border-burgundy/25 px-3 py-1.5 text-sm font-medium text-burgundy transition-colors hover:bg-burgundy/5 disabled:opacity-60", className)}
    >
      <Languages className="size-4" aria-hidden />
      <span lang={locale === "en" ? "ur" : "en"}>{t("lang.switchTo")}</span>
    </button>
  );
}
