import { SearchX } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-xl bg-ink/10", className)} />;
}

export function EmptyState({ title, text, action, icon }: { title: string; text?: string; action?: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-dashed border-burgundy/30 bg-white px-6 py-14 text-center">
      <div className="mx-auto mb-4 grid size-16 place-items-center rotate-45 rounded-lg border border-burgundy/30 bg-ivory">
        <span className="-rotate-45 text-burgundy">{icon ?? <SearchX className="size-7" />}</span>
      </div>
      <h3 className="font-serif text-2xl font-semibold text-burgundy">{title}</h3>
      {text && <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
