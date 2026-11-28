import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Please provide a brief subject (at least 3 characters).")
    .max(140, "Subject must be 140 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  website: z.string().max(200).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
