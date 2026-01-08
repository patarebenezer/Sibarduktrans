// validationSchema.ts
import { z } from "zod";

export const RegisterAccountTransmigranValidation = z
  .object({
    no_telepon: z
      .string()
      .min(1, "No. Telepon tidak boleh kosong")
      .max(30, "No. Telepon maksimal 30 karakter"),
    email: z
      .string()
      .min(1, "Email tidak boleh kosong")
      .max(100, "Email maksimal 100 karakter"),
    password: z
      .string()
      .min(8, { message: "Password harus memiliki minimal 8 karakter" }),
    confirm_password: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirm_password) {
      ctx.addIssue({
        path: ["confirmPassword"],
        message: "Konfirmasi password harus sama dengan password",
        code: "custom",
      });
    }
  });
