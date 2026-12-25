import { z } from "zod";
import type { TFn } from "@/lib/i18n/shared";

/** Schemas are built per-locale so validation messages are translated. */
export function rishtaSchemaFor(t: TFn) {
  const num = (msg: Parameters<TFn>[0]) => z.number({ error: t(msg) });
  const optionalText = (max: number) => z.string().trim().max(max, t("v.max")).optional().or(z.literal(""));
  return z.object({
    gender: z.enum(["Male", "Female"], { error: t("v.gender") }),
    age: num("v.ageReq").int(t("v.ageInt")).min(18, t("v.ageMin")).max(100, t("v.ageMax")),
    heightFeet: num("v.feet").int(t("v.feet")).min(3, t("v.feet")).max(8, t("v.feet")),
    heightInches: num("v.inches").int(t("v.inches")).min(0, t("v.inches")).max(11, t("v.inches")),
    caste: z.string().trim().min(2, t("v.caste")).max(100, t("v.max")),
    city: z.string().trim().min(2, t("v.city")).max(100, t("v.max")),
    familyMembers: num("v.members").int(t("v.members")).min(1, t("v.members")).max(50, t("v.members")),
    familyDetails: z.string().trim().min(10, t("v.familyDetails")).max(3000, t("v.max")),
    education: optionalText(150),
    profession: optionalText(150),
    contactNumber: z.string().trim().regex(/^\+?[0-9][0-9\s-]{8,17}$/, t("v.phone")),
    isPublished: z.boolean(),
  }).refine((v) => v.heightFeet * 12 + v.heightInches <= 96, { path: ["heightInches"], message: t("v.heightMax") });
}

export type RishtaFormValues = z.infer<ReturnType<typeof rishtaSchemaFor>>;

/** Form values -> DB row (height stored as total inches). */
export function toRow(v: RishtaFormValues) {
  return {
    gender: v.gender,
    age: v.age,
    height_inches: v.heightFeet * 12 + v.heightInches,
    caste: v.caste.trim(),
    city: v.city.trim(),
    family_members: v.familyMembers,
    family_details: v.familyDetails.trim(),
    education: v.education?.trim() || null,
    profession: v.profession?.trim() || null,
    contact_number: v.contactNumber.replace(/[\s-]/g, ""),
    is_published: v.isPublished,
  };
}

export function inquirySchemaFor(t: TFn) {
  return z.object({
    name: z.string().trim().min(2, t("v.name")).max(100, t("v.max")),
    email: z.string().trim().email(t("v.email")).max(200, t("v.max")).optional().or(z.literal("")),
    phone: z.string().trim().max(30, t("v.max")).optional().or(z.literal("")),
    message: z.string().trim().min(10, t("v.message")).max(2000, t("v.max")),
    rishtaId: z.string().optional(),
    website: z.string().max(0).optional(), // honeypot
  }).refine((v) => v.email || v.phone, { path: ["email"], message: t("v.contactOne") });
}
export type InquiryValues = z.infer<ReturnType<typeof inquirySchemaFor>>;

export function loginSchemaFor(t: TFn) {
  return z.object({
    email: z.string().trim().email(t("v.email")),
    password: z.string().min(6, t("v.password")),
  });
}
export type LoginValues = z.infer<ReturnType<typeof loginSchemaFor>>;
