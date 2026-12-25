"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Inbox, LayoutDashboard, ListChecks, LogOut, PlusCircle } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useT } from "@/lib/i18n/client";
import type { Key } from "@/lib/i18n/en";
import { Logo } from "@/components/layout/logo";
import { logoutAction } from "@/lib/actions/auth";
import { cn } from "@/lib/utils/cn";

const nav: { href: string; label: Key; icon: typeof Inbox; exact?: boolean }[] = [
  { href: "/admin/dashboard", label: "a.nav.dashboard", icon: LayoutDashboard },
  { href: "/admin/rishtas", label: "a.nav.manage", icon: ListChecks, exact: true },
  { href: "/admin/rishtas/add", label: "a.nav.add", icon: PlusCircle, exact: true },
  { href: "/admin/inquiries", label: "a.nav.inquiries", icon: Inbox },
];

export function AdminSidebar({ email, unread }: { email: string; unread: number }) {
  const t = useT();
  const path = usePathname();
  return (
    <aside className="border-b border-burgundy/15 bg-white lg:fixed lg:inset-y-0 lg:w-64 lg:border-b-0 lg:border-e">
      <div className="flex items-center justify-between px-4 py-3 lg:block lg:px-6 lg:py-6"><Logo />
        <div className="flex items-center gap-1 lg:hidden"><LanguageSwitcher /><form action={logoutAction}><button className="rounded-full p-2 text-ink/60 hover:bg-ink/5" aria-label={t("a.nav.logout")}><LogOut className="size-5" /></button></form></div>
      </div>
      <nav aria-label={t("a.nav.aria")} className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-4">
        {nav.map(({ href, label, icon: Icon, exact }) => {
          const on = exact ? path === href || (href === "/admin/rishtas" && path.startsWith("/admin/rishtas/edit")) : path.startsWith(href);
          return (
            <Link key={href} href={href} aria-current={on ? "page" : undefined}
              className={cn("flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors", on ? "bg-burgundy text-white" : "text-ink/70 hover:bg-burgundy/5")}>
              <Icon className="size-4" />{t(label)}
              {href === "/admin/inquiries" && unread > 0 && <span className="ms-auto rounded-full bg-gold px-2 text-xs text-ink">{unread}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="hidden px-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block lg:p-4">
        <LanguageSwitcher className="mb-2 ms-3" />
        <Link href="/" target="_blank" className="mb-2 flex items-center gap-2 px-3.5 py-2 text-sm text-ink/60 hover:text-burgundy"><ExternalLink className="size-4" />{t("a.nav.viewSite")}</Link>
        <p className="truncate px-3.5 text-xs text-ink/50">{email}</p>
        <form action={logoutAction}><button className="mt-2 flex w-full items-center gap-3 rounded-xl border border-ink/15 px-3.5 py-2.5 text-sm hover:bg-ink/5"><LogOut className="size-4" />{t("a.nav.logout")}</button></form>
      </div>
    </aside>
  );
}
