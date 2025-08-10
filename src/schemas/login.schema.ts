import {z} from "zod/v4"

export const signinSchema = z.object({
    email: z.string(),
    password: z.string()
})