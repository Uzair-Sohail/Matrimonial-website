import { cookies } from "next/headers";
import { en } from "./en";
import { ur } from "./ur";
import { createT, isLocale, LOCALE_COOKIE, type Dict, type Locale } from "./shared";

export const dictionaries: Record<Locale, Dict> = { en, ur };

/** Server-side: current locale from cookie (default English). */
export async function getLocale(): Promise<Locale> {
  const v = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(v) ? v : "en";
}

export async function getT() {
  const locale = await getLocale();
  return { t: createT(dictionaries[locale]), locale, dict: dictionaries[locale] };
}
