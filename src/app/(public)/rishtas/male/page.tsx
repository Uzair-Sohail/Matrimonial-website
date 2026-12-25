import type { Metadata } from "next";
import { Suspense } from "react";
import { getT } from "@/lib/i18n";
import { Listing, ListingSkeleton, PageIntro } from "@/components/rishtas/listing";
import { parseFilters } from "@/lib/utils/filters";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("male.title"), description: t("male.metaDesc"), alternates: { canonical: "/rishtas/male" } };
}

export default async function MaleRishtasPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { t } = await getT();
  const filters = parseFilters(await searchParams, "Male");
  return (
    <>
      <PageIntro eyebrow={t("browse.eyebrow")} title={t("male.title")} text={t("male.text")} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Suspense key={JSON.stringify(filters)} fallback={<ListingSkeleton />}>
          <Listing filters={filters} basePath="/rishtas/male" forceGender="Male" />
        </Suspense>
      </div>
    </>
  );
}
