import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  category: z.string().min(1, "Choose an inquiry category."),
  message: z.string().trim().min(10, "Please enter at least 10 characters."),
});

export const interestSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  message: z.string().trim().min(10, "Please enter at least 10 characters."),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export type ContactValues = z.infer<typeof contactSchema>;
export type InterestValues = z.infer<typeof interestSchema>;
export type NewsletterValues = z.infer<typeof newsletterSchema>;

