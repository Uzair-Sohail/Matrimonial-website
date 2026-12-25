import { cn } from "@/lib/utils/cn";

/** Pointed (ogee-style) Islamic arch outline. Pure SVG, decorative. */
export function ArchFrame({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("relative", className)}>
      <svg viewBox="0 0 400 520" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden fill="none">
        <path d="M12 520V210C12 120 120 70 200 8c80 62 188 112 188 202v310" stroke="#C2185B" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d="M28 520V214C28 132 128 86 200 34c72 54 172 100 172 180v306" stroke="#C2185B" strokeOpacity="0.45" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3 text-burgundy", className)} aria-hidden>
      <span className="h-px w-16 bg-burgundy/30" />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"><rect x="3" y="3" width="10" height="10" /><rect x="3" y="3" width="10" height="10" transform="rotate(45 8 8)" /></svg>
      <span className="h-px w-16 bg-burgundy/30" />
    </div>
  );
}

export function SectionHeading({ eyebrow, title, text, light, className }: { eyebrow?: string; title: string; text?: string; light?: boolean; className?: string }) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-burgundy">{eyebrow}</p>}
      <h2 className={cn("text-3xl font-bold sm:text-4xl", light ? "text-white" : "text-ink")}>{title}</h2>
      <Divider className="mt-5" />
      {text && <p className={cn("mt-5 leading-relaxed", light ? "text-white/75" : "text-ink/70")}>{text}</p>}
    </div>
  );
}

export function Bismillah({ className }: { className?: string }) {
  return (
    <p lang="ar" dir="rtl" className={cn("font-arabic text-3xl leading-[1.8] text-burgundy sm:text-4xl", className)}>
      بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
    </p>
  );
}
