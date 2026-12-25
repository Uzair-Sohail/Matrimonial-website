"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useT } from "@/lib/i18n/client";
import { cn } from "@/lib/utils/cn";

export function Header() {
  const t = useT();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/rishtas", label: t("nav.browse") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ];
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-burgundy/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
              className={cn("relative py-1 text-sm font-medium transition-colors hover:text-burgundy after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-burgundy after:transition-transform hover:after:scale-x-100",
                active(l.href) ? "text-burgundy after:scale-x-100" : "text-ink/75")}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button className="grid size-10 place-items-center rounded-full text-burgundy md:hidden" aria-label={open ? t("nav.close") : t("nav.open")} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="animate-fade-up border-t border-burgundy/15 bg-ivory px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className={cn("block rounded-lg px-3 py-3 text-base", active(l.href) ? "bg-burgundy/5 font-medium text-burgundy" : "text-ink/80")}>
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
