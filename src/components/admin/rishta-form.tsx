"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { useMemo } from "react";
import { useT } from "@/lib/i18n/client";
import { rishtaSchemaFor, type RishtaFormValues } from "@/lib/validations/rishta";
import { createRishta, updateRishta } from "@/lib/actions/rishta";
import { Field, Input, Select, Textarea } from "@/components/ui/form";
import { Button, buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

const blank: Partial<RishtaFormValues> = { isPublished: false, heightFeet: 5, heightInches: 6 };

function Card({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-2xl border border-burgundy/15 bg-white p-5 shadow-soft sm:p-7">
      <legend className="sr-only">{title}</legend>
      <h2 className="mb-5 flex items-center gap-3 text-2xl font-semibold text-burgundy">
        <span className="grid size-8 place-items-center rounded-full bg-burgundy/10 font-sans text-sm text-burgundy">{n}</span>{title}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function RishtaForm({ id, initial }: { id?: string; initial?: RishtaFormValues }) {
  const t = useT();
  const schema = useMemo(() => rishtaSchemaFor(t), [t]);
  const router = useRouter();
  const toast = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RishtaFormValues>({
    resolver: zodResolver(schema),
    defaultValues: (initial ?? blank) as RishtaFormValues,
  });
  const num = { valueAsNumber: true } as const;

  async function onSubmit(v: RishtaFormValues) {
    const res = id ? await updateRishta(id, v) : await createRishta(v);
    if (!res.ok) return toast.error(res.error);
    toast.success(res.message ?? t("form.saved"));
    router.push("/admin/rishtas");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Card n={1} title={t("form.s1")}>
        <Field label={t("form.gender")} htmlFor="gender" error={errors.gender?.message}>
          <Select id="gender" aria-invalid={!!errors.gender} defaultValue="" {...register("gender")}>
            <option value="" disabled>{t("form.select")}</option><option value="Male">{t("gender.Male")}</option><option value="Female">{t("gender.Female")}</option>
          </Select>
        </Field>
        <Field label={t("form.age")} htmlFor="age" error={errors.age?.message}>
          <Input id="age" type="number" inputMode="numeric" aria-invalid={!!errors.age} {...register("age", num)} />
        </Field>
        <Field label={t("form.feet")} htmlFor="ft" error={errors.heightFeet?.message}>
          <Input id="ft" type="number" inputMode="numeric" aria-invalid={!!errors.heightFeet} {...register("heightFeet", num)} />
        </Field>
        <Field label={t("form.inches")} htmlFor="in" error={errors.heightInches?.message} hint={t("form.inchesHint")}>
          <Input id="in" type="number" inputMode="numeric" aria-invalid={!!errors.heightInches} {...register("heightInches", num)} />
        </Field>
      </Card>

      <Card n={2} title={t("form.s2")}>
        <Field label={t("form.caste")} htmlFor="caste" error={errors.caste?.message}><Input id="caste" aria-invalid={!!errors.caste} {...register("caste")} /></Field>
        <Field label={t("form.city")} htmlFor="city" error={errors.city?.message}><Input id="city" aria-invalid={!!errors.city} {...register("city")} /></Field>
        <Field label={t("form.education")} htmlFor="edu" error={errors.education?.message}><Input id="edu" {...register("education")} /></Field>
        <Field label={t("form.profession")} htmlFor="prof" error={errors.profession?.message}><Input id="prof" {...register("profession")} /></Field>
      </Card>

      <Card n={3} title={t("form.s3")}>
        <Field label={t("form.members")} htmlFor="fm" error={errors.familyMembers?.message}>
          <Input id="fm" type="number" inputMode="numeric" aria-invalid={!!errors.familyMembers} {...register("familyMembers", num)} />
        </Field>
        <Field label={t("form.details")} htmlFor="fd" error={errors.familyDetails?.message} className="sm:col-span-2" hint={t("form.detailsHint")}>
          <Textarea id="fd" rows={6} aria-invalid={!!errors.familyDetails} {...register("familyDetails")} />
        </Field>
      </Card>

      <Card n={4} title={t("form.s4")}>
        <Field label={t("form.contact")} htmlFor="cn" error={errors.contactNumber?.message} hint={t("form.contactHint")}>
          <Input id="cn" dir="ltr" type="tel" autoComplete="off" aria-invalid={!!errors.contactNumber} {...register("contactNumber")} />
        </Field>
      </Card>

      <Card n={5} title={t("form.s5")}>
        <label className="flex items-start gap-3 sm:col-span-2">
          <input type="checkbox" className="mt-1 size-4 accent-[#C2185B]" {...register("isPublished")} />
          <span><span className="block text-sm font-medium">{t("form.publish")}</span><span className="text-xs text-ink/55">{t("form.publishHint")}</span></span>
        </label>
      </Card>

      <div className="flex gap-3">
        <Button type="submit" size="lg" disabled={isSubmitting}><Save className="size-4" />{isSubmitting ? t("form.saving") : id ? t("form.save") : t("form.add")}</Button>
        <Link href="/admin/rishtas" className={buttonClass("ghost", "lg")}>{t("common.cancel")}</Link>
      </div>
    </form>
  );
}
