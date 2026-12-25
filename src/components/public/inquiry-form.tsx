"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useMemo } from "react";
import { useT } from "@/lib/i18n/client";
import { inquirySchemaFor, type InquiryValues } from "@/lib/validations/rishta";
import { submitInquiry } from "@/lib/actions/inquiry";
import { Field, Input, Textarea } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function InquiryForm({ rishtaId, defaultMessage }: { rishtaId?: string; defaultMessage?: string }) {
  const t = useT();
  const schema = useMemo(() => inquirySchemaFor(t), [t]);
  const toast = useToast();
  const [done, setDone] = useState<string | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<InquiryValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", message: defaultMessage ?? "", rishtaId, website: "" },
  });

  async function onSubmit(v: InquiryValues) {
    const res = await submitInquiry(v);
    if (res.ok) { setDone(res.message ?? t("inq.sent")); toast.success(res.message ?? t("inq.sent")); reset(); }
    else toast.error(res.error);
  }

  if (done) return <div role="status" className="rounded-2xl border border-olive/40 bg-olive/5 p-6 text-center text-olive">{done}</div>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <Field label={t("inq.name")} htmlFor="i-name" error={errors.name?.message}>
        <Input id="i-name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("inq.email")} htmlFor="i-email" error={errors.email?.message}>
          <Input id="i-email" dir="ltr" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
        </Field>
        <Field label={t("inq.phone")} htmlFor="i-phone" error={errors.phone?.message}>
          <Input id="i-phone" dir="ltr" type="tel" autoComplete="tel" {...register("phone")} />
        </Field>
      </div>
      <Field label={t("inq.message")} htmlFor="i-msg" error={errors.message?.message} hint={rishtaId ? t("inq.hint") : undefined}>
        <Textarea id="i-msg" aria-invalid={!!errors.message} {...register("message")} />
      </Field>
      {/* Honeypot: hidden from people, bots fill it. */}
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" {...register("website")} />
      <Button type="submit" size="lg" disabled={isSubmitting}><Send className="size-4" />{isSubmitting ? t("inq.sending") : t("inq.send")}</Button>
    </form>
  );
}
