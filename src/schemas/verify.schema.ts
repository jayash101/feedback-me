import { z } from "zod/v4";

export const verifySchema = z.object({
  verifyCode: z
    .string()
    .min(6, { message: "Verification code must be 6 digits" }),
});
