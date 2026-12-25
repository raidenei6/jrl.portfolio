import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  subject: z
    .string()
    .trim()
    .min(3, "Enter at least 3 characters.")
    .max(150)
    .refine((subject) => !/[\r\n]/.test(subject), "Use a single-line subject."),
  message: z.string().trim().min(10, "Enter at least 10 characters.").max(5000),
});

export const contactSubmissionSchema = contactSchema.extend({
  website: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
