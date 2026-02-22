/**
 * Zod validation schemas for authentication endpoints.
 */
import { z } from "zod";

export const signupSchema = z.object({
    email: z
        .string()
        .email("Please enter a valid email address.")
        .max(255)
        .transform((e) => e.toLowerCase().trim()),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters.")
        .max(128, "Password is too long."),
});

export const loginSchema = z.object({
    email: z
        .string()
        .email("Please enter a valid email address.")
        .transform((e) => e.toLowerCase().trim()),
    password: z.string().min(1, "Password is required."),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
