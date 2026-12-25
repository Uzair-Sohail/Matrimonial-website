// Central, configurable site settings. Everything comes from environment variables.
const digits = (v: string | undefined) => (v ?? "").replace(/[^\d]/g, "");

export const siteConfig = {
  title: process.env.SITE_TITLE || "Nikah Rishta",
  urduTitle: "نکاح رشتہ",
  tagline: "A Beautiful Beginning, Through Halal Connections.",
  description:
    process.env.SITE_DESCRIPTION ||
    "A premium Islamic matchmaking platform. Browse rishta profiles and connect through family-led, halal introductions.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  whatsapp: digits(process.env.CONTACT_WHATSAPP),
  phone: (process.env.CONTACT_PHONE ?? "").trim(),
  email: (process.env.CONTACT_EMAIL ?? "").trim(),
};

export function whatsappLink(message?: string) {
  if (!siteConfig.whatsapp) return null;
  const q = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${siteConfig.whatsapp}${q}`;
}

export const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export const PAGE_SIZE = 12;
export const ADMIN_PAGE_SIZE = 10;
