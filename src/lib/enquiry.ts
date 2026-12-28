import { z } from "zod";
import { en } from "@/lib/i18n/en";

const service = z.string().refine((s) => Object.hasOwn(en.services, s));

/** What the server accepts from an enquiry form. `trap` is a hidden field only bots fill in. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().regex(/^[+\d\s()-]{7,20}$/),
  service,
  location: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10).max(1000),
  trap: z.string().max(200),
  page: z.string().max(200),
  language: z.string().max(10),
});

export type Enquiry = z.infer<typeof enquirySchema>;
