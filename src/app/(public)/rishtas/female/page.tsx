import type { Metadata } from "next";
import { Suspense } from "react";
import { getT } from "@/lib/i18n";
import { Listing, ListingSkeleton, PageIntro } from "@/components/rishtas/listing";
import { parseFilters } from "@/lib/utils/filters";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("female.title"), description: t("female.metaDesc"), alternates: { canonical: "/rishtas/female" } };
}

export default async function FemaleRishtasPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { t } = await getT();
  const filters = parseFilters(await searchParams, "Female");
  return (
    <>
      <PageIntro eyebrow={t("browse.eyebrow")} title={t("female.title")} text={t("female.text")} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Suspense key={JSON.stringify(filters)} fallback={<ListingSkeleton />}>
          <Listing filters={filters} basePath="/rishtas/female" forceGender="Female" />
        </Suspense>
      </div>
    </>
  );
}
