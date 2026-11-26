import { z } from 'zod';

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: 'Please provide your full name (at least 2 characters).' })
    .max(100, { message: 'Name must not exceed 100 characters.' }),
  organisation: z.string().trim().max(120).optional().or(z.literal('')),
  position: z.string().trim().max(100).optional().or(z.literal('')),
  email: z
    .string()
    .trim()
    .min(1, { message: 'Please provide your email address.' })
    .email({ message: 'Please provide a valid email address.' }),
  telephone: z
    .string()
    .trim()
    .max(30, { message: 'Telephone number is too long.' })
    .optional()
    .or(z.literal('')),
  enquiryNature: z
    .string()
    .min(1, { message: 'Please select the nature of your enquiry.' }),
  message: z
    .string()
    .trim()
    .min(10, { message: 'Please enter a message of at least 10 characters.' })
    .max(2500, { message: 'Message must not exceed 2500 characters.' }),
  _honey: z.string().max(0).optional().or(z.literal('')),
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;
