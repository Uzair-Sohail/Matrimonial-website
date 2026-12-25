import Link from "next/link";
import { Heart } from "lucide-react";
import { siteConfig } from "@/lib/config";

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${siteConfig.title} home`}>
      <span className="grid size-10 place-items-center rounded-2xl bg-brand shadow-md shadow-burgundy/25 transition-transform group-hover:rotate-6">
        <Heart className="size-5 fill-white text-white" />
      </span>
      <span className="leading-none">
        <span className={`block font-serif text-xl font-semibold ${light ? "text-white" : "text-ink"}`}>{siteConfig.title}</span>
        <span lang="ur" className="mt-1 block font-urdu text-xs text-burgundy">{siteConfig.urduTitle}</span>
      </span>
    </Link>
  );
}
