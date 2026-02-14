import { z } from "zod"

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export const signupIdentifierSchema = z.object({
  email: z.string().email("Enter a valid email"),
})

export const signupSchema = loginSchema.extend({
  displayName: z.string().min(1, "Name is required").optional(),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>
export type SignupIdentifierFormData = z.infer<typeof signupIdentifierSchema>
