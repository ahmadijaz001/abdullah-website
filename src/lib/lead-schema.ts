import { z } from "zod";

/**
 * Lead validation schema (shared by the client form and the API route).
 * Keeping a single source of truth means client + server validation never drift.
 */
export const leadSchema = z.object({
  name: z
    .string()
    .min(2, "Please enter your full name.")
    .max(80, "Name is too long."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .min(6, "Please enter a valid phone number.")
    .max(25, "Phone number is too long.")
    .regex(/^[+\d][\d\s()-]{5,}$/, "Use digits, spaces, () and - only."),
  country: z.string().min(2, "Please select your country."),
  ageGroup: z.string().min(1, "Please select an age group."),
  course: z.string().min(1, "Please choose a course of interest."),
  message: z.string().max(1000, "Message is too long.").optional().or(z.literal("")),
  // Where the lead originated (hero, course slug, contact, etc.).
  source: z.string().default("website"),
  // Honeypot — must stay empty. Real users never fill a hidden field.
  company: z.string().max(0).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

/** The stored lead record (matches the spec's typed Lead model). */
export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  ageGroup: string;
  course: string;
  message?: string;
  source: string;
  createdAt: string;
};
