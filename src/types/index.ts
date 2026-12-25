export type Gender = "Male" | "Female";

/** Public shape. Deliberately has no contact number. */
export interface Rishta {
  id: string;
  gender: Gender;
  age: number;
  height_inches: number;
  caste: string;
  city: string;
  family_members: number;
  family_details: string;
  education: string | null;
  profession: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface AdminRishta extends Rishta {
  contact_number: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  rishta_id: string | null;
  is_read: boolean;
  created_at: string;
}

export type ActionResult = { ok: true; message?: string } | { ok: false; error: string };
