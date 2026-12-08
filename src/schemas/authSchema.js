import { password } from "bun";
import { z } from "zod";

const signUpSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(2),
  role:z.string()
});

const signInSchema = z.object({
  email: z.email(1),
  password: z.string().min(1),
});

export { signUpSchema, signInSchema };
