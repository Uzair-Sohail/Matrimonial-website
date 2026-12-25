import type { Metadata } from "next";
import { getT } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getAdminRishta } from "@/lib/queries";
import { inchesToFeetInches, isUuid, shortId } from "@/lib/utils/format";
import { RishtaForm } from "@/components/admin/rishta-form";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("form.editTitle") };
}

export default async function EditRishta({ params }: { params: Promise<{ id: string }> }) {
  const { t } = await getT();
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const { supabase } = await requireAdmin();
  const r = await getAdminRishta(supabase, id);
  if (!r) notFound();
  const { feet, inches } = inchesToFeetInches(r.height_inches);
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-4xl font-semibold text-burgundy">{t("form.editTitle")}</h1>
      <p className="mb-6 text-sm text-ink/55">{t("form.reference")} <span dir="ltr">#{shortId(r.id)}</span></p>
      <RishtaForm id={r.id} initial={{
        gender: r.gender, age: r.age, heightFeet: feet, heightInches: inches, caste: r.caste, city: r.city,
        familyMembers: r.family_members, familyDetails: r.family_details, education: r.education ?? "",
        profession: r.profession ?? "", contactNumber: r.contact_number, isPublished: r.is_published,
      }} />
    </div>
  );
}
