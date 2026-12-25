"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn } from "lucide-react";
import { useMemo } from "react";
import { useT } from "@/lib/i18n/client";
import { loginSchemaFor, type LoginValues } from "@/lib/validations/rishta";
import { loginAction } from "@/lib/actions/auth";
import { Field, Input } from "@/components/ui/form";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const t = useT();
  const schema = useMemo(() => loginSchemaFor(t), [t]);
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({ resolver: zodResolver(schema) });

  async function onSubmit(v: LoginValues) {
    setError(null);
    const res = await loginAction(v);
    if (!res.ok) return setError(res.error);
    router.replace("/admin/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <Field label={t("login.email")} htmlFor="l-email" error={errors.email?.message}>
        <Input id="l-email" dir="ltr" type="email" autoComplete="username" aria-invalid={!!errors.email} {...register("email")} />
      </Field>
      <Field label={t("login.password")} htmlFor="l-pass" error={errors.password?.message}>
        <Input id="l-pass" dir="ltr" type="password" autoComplete="current-password" aria-invalid={!!errors.password} {...register("password")} />
      </Field>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}><LogIn className="size-4" />{isSubmitting ? t("login.signing") : t("login.signin")}</Button>
    </form>
  );
}
