import type { Metadata } from "next";
import { Suspense } from "react";
import { getT } from "@/lib/i18n";
import { Listing, ListingSkeleton, PageIntro } from "@/components/rishtas/listing";
import { parseFilters } from "@/lib/utils/filters";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("browse.title"), description: t("browse.metaDesc"), alternates: { canonical: "/rishtas" } };
}

export default async function RishtasPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { t } = await getT();
  const sp = await searchParams;
  const filters = parseFilters(sp);
  return (
    <>
      <PageIntro eyebrow={t("browse.eyebrow")} title={t("browse.title")} text={t("browse.text")} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Suspense key={JSON.stringify(filters)} fallback={<ListingSkeleton />}>
          <Listing filters={filters} basePath="/rishtas" />
        </Suspense>
      </div>
    </>
  );
}
