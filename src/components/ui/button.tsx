import Link from "next/link";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "gold" | "outline" | "ghost" | "danger" | "olive";
const variants: Record<Variant, string> = {
  primary: "bg-burgundy text-white shadow-md shadow-burgundy/25 hover:bg-burgundy-dark",
  gold: "bg-brand text-white shadow-md shadow-burgundy/25 hover:brightness-110",
  olive: "bg-olive text-white hover:bg-[#33316a]",
  outline: "border border-burgundy/30 bg-white text-burgundy hover:bg-burgundy/5",
  ghost: "text-ink/70 hover:bg-ink/5",
  danger: "bg-red-700 text-white hover:bg-red-800",
};
export const buttonClass = (variant: Variant = "primary", size: "sm" | "md" | "lg" = "md", extra?: string) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
    size === "sm" ? "px-3.5 py-1.5 text-sm" : size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm",
    variants[variant],
    extra,
  );

type Props = { variant?: Variant; size?: "sm" | "md" | "lg" } & React.ButtonHTMLAttributes<HTMLButtonElement>;
export function Button({ variant, size, className, ...p }: Props) {
  return <button {...p} className={buttonClass(variant, size, className)} />;
}

export function LinkButton({
  href, variant, size, className, external, ...p
}: { href: string; variant?: Variant; size?: "sm" | "md" | "lg"; className?: string; external?: boolean; children: React.ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const cls = buttonClass(variant, size, className);
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...p} />;
  return <Link href={href} className={cls} {...p} />;
}
