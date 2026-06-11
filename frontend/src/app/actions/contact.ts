'use server';

import { z } from 'zod';

import { BACKEND_URL } from '@/config/api';

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  company: z.string().optional(),
  interest: z.string().min(1, { message: "Please select an area of interest" }),
  budget: z.string().min(1, { message: "Please select a budget range" }),
  message: z.string().min(50, { message: "Please describe your project in at least 50 characters" }),
});

export type ContactInput = z.infer<typeof contactSchema>;

export async function submitContactForm(data: ContactInput) {
  const result = contactSchema.safeParse(data);
  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/leads/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const body = await res.json();

    if (!res.ok) {
      return {
        success: false,
        errors: body.errors || { message: ['Failed to submit contact request'] },
      };
    }

    return {
      success: true,
    };
  } catch (error) {
    console.error('Failed to submit contact form:', error);
    return {
      success: false,
      errors: {
        message: ['An unexpected error occurred while saving the lead. Please try again.']
      } as any
    };
  }
}
