"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";
import { useT } from "@/lib/i18n/client";

type Toast = { id: number; type: "success" | "error"; text: string };
const Ctx = createContext<{ success: (t: string) => void; error: (t: string) => void }>({ success() {}, error() {} });

export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const t = useT();
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((type: Toast["type"], text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, type, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
  }, []);
  const dismiss = (id: number) => setToasts((t) => t.filter((x) => x.id !== id));

  return (
    <Ctx.Provider value={{ success: (t) => push("success", t), error: (t) => push("error", t) }}>
      {children}
      <div aria-live="polite" className="fixed bottom-4 end-4 start-4 sm:start-auto z-[100] flex flex-col gap-2 sm:w-96">
        {toasts.map((x) => (
          <div
            key={x.id}
            role={x.type === "error" ? "alert" : "status"}
            className={`animate-fade-up flex items-start gap-3 rounded-xl border bg-white p-4 shadow-soft ${x.type === "error" ? "border-burgundy/40" : "border-olive/40"}`}
          >
            {x.type === "success" ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-olive" /> : <XCircle className="mt-0.5 size-5 shrink-0 text-burgundy" />}
            <p className="flex-1 text-sm">{x.text}</p>
            <button onClick={() => dismiss(x.id)} aria-label={t("common.dismiss")} className="text-ink/50 hover:text-ink"><X className="size-4" /></button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
