import { z } from "zod"

export const emailSchema = z.string().email()
export const amountSchema = z.number().positive()
