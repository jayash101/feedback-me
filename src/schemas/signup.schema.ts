import { z } from "zod/v4";

export const usernameValidation = z
  .string()
  .min(3, "Username must be at least 3 characters")
  .max(20, "Username must not be more than 20 characters")
  .regex(/^(?!.*\.\.)(?!.*\.$)[^\W][\w.]{0,29}$/, "Invalid username format");

export const signupSchema = z.object({
  username: usernameValidation,
  email: z.email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/, {
      message:
        "Password must have at least one uppercase, one symbol, one letter and must be at least 8 characters long",
    }),
});
