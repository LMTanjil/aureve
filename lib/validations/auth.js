import { z } from "zod";

const email = z.email("Enter a valid email").trim().toLowerCase().max(254);

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email,
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be at most 72 characters"), // bcrypt limit
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required").max(72),
});

export function formatZodError(error) {
  return z.flattenError(error).fieldErrors;
}
