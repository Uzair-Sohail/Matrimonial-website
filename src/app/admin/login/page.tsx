import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/layout/logo";
import { LoginForm } from "@/components/admin/login-form";
import { getT } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { getAdmin } from "@/lib/auth";
import { supabaseConfigured } from "@/lib/config";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("login.title") };
}

export default async function LoginPage() {
  const { t } = await getT();
  if (supabaseConfigured && (await getAdmin())) redirect("/admin/dashboard");
  return (
    <div className="relative grid min-h-screen place-items-center bg-brand px-4">
      <div className="pattern-islamic absolute inset-0 opacity-[0.12] invert" aria-hidden />
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl sm:p-10">
        <div className="absolute end-4 top-4"><LanguageSwitcher /></div>
        <div className="mb-8 mt-4 flex justify-center"><Logo /></div>
        <h1 className="text-center text-3xl font-semibold text-burgundy">{t("login.title")}</h1>
        <p className="mb-6 mt-1 text-center text-sm text-ink/60">{t("login.sub")}</p>
        {!supabaseConfigured && (
          <p className="mb-4 rounded-xl border border-burgundy/30 bg-white p-3 text-sm text-ink/70">{t("login.noConfig")}</p>
        )}
        <LoginForm />
        <Link href="/" className="mt-6 block text-center text-sm text-ink/55 hover:text-burgundy">{t("login.back")}</Link>
      </div>
    </div>
  );
}
