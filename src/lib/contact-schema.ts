import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email.").max(254),
  message: z.string().trim().min(1, "Please write a message.").max(4000),
  // Hidden field a person leaves empty.
  trap: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
