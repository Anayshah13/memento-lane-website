import { z } from "zod";
import { buildWhatsAppUrl } from "./brand";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  phone: z
    .string()
    .trim()
    .max(24, "That number looks too long.")
    .refine((v) => /^[+\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 10, "Please enter a valid phone number."),
  message: z.string().trim().min(3, "Tell us what you'd like us to make.").max(1500),
});

export type InquiryValues = z.infer<typeof inquirySchema>;

/** Enquiries are delivered as a prefilled WhatsApp message to the studio number. */
export function getInquiryWhatsAppUrl({ name, phone, message }: InquiryValues): string {
  return buildWhatsAppUrl(
    `Hi Memento Lane! I'd like to order something custom.\n\nName: ${name}\nPhone: ${phone}\n\n${message}`,
  );
}
