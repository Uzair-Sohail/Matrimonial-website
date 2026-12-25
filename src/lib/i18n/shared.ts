import type { Key } from "./en";

export type Locale = "en" | "ur";
export const LOCALES: Locale[] = ["en", "ur"];
export const LOCALE_COOKIE = "lang";
export type Dict = Record<Key, string>;
export type TFn = (key: Key, vars?: Record<string, string | number>) => string;

export function createT(dict: Dict): TFn {
  return (key, vars) => {
    let s: string = dict[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  };
}
export const isLocale = (v: unknown): v is Locale => v === "en" || v === "ur";
