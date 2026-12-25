import type { Metadata } from "next";
import { getT } from "@/lib/i18n";
import { RishtaForm } from "@/components/admin/rishta-form";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("form.add") };
}

export default async function AddRishta() {
  const { t } = await getT();
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-4xl font-semibold text-burgundy">{t("form.add")}</h1>
      <RishtaForm />
    </div>
  );
}
