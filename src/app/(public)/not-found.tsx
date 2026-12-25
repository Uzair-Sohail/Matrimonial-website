import { getT } from "@/lib/i18n";
import Link from "next/link";
import { EmptyState } from "@/components/ui/states";
import { buttonClass } from "@/components/ui/button";

export default async function NotFound() {
  const { t } = await getT();
  return (
    <div className="mx-auto max-w-2xl px-4 py-24">
      <EmptyState title={t("nf.title")} text={t("nf.text")}
        action={<Link href="/rishtas" className={buttonClass()}>{t("nav.browse")}</Link>} />
    </div>
  );
}
