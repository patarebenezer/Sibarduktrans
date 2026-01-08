"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_USER_PERMISSION, UserPermission } from "@/types/user_permission";
import { TABLE_USER_ROLE, UserRole } from "@/types/user_role";
import { TABLE_USERS, User } from "@/types/users";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";

export async function login(
  email: string,
  password: string,
  captchaToken: string
) {
  try {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY ?? "";
    const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${captchaToken}`;

    const captchaResponse = await fetch(verifyUrl, { method: "POST" });
    const captchaData = await captchaResponse.json();

    if (!captchaData.success) {
      return {
        status: 400,
        message: `Captcha verification failed: ${captchaData["error-codes"]} (${
          secretKey ? "Secret key exists" : "Secret key not found"
        })`,
      };
    }

    // Ambil data pengguna dari API
    const response = await apiClient.get<User[]>(
      `${TABLE_USERS}?filter=email==${email}`
    );
    const user = response.data;

    if (user && (await bcrypt.compare(password, user[0].password))) {
      // Ambil role dan permission pengguna
      const rolesResponse = await apiClient.post<UserRole[]>(
        `/${TABLE_USER_ROLE}/_expand?filter=user_id==${user[0].id}`,
        [
          {
            table: "roles",
            fields: ["name"],
            on: ["role_id==id"],
          },
        ]
      );
      const permissionsResponse = await apiClient.post<UserPermission[]>(
        `/${TABLE_USER_PERMISSION}/_expand?filter=user_id==${user[0].id}`,
        [
          {
            table: "permissions",
            fields: ["code", "name"],
            on: ["permission_id==id"],
          },
        ]
      );

      const cookie = cookies();
      cookie.set("id", user[0].id.toString(), {
        httpOnly: true,
        maxAge: 86400, // Masa berlaku 1 hari
      });

      cookie.set("email", user[0].email, {
        httpOnly: true,
        maxAge: 86400,
      });

      cookie.set("nama", user[0].nama, {
        httpOnly: true,
        maxAge: 86400,
      });

      cookie.set("role", rolesResponse.data[0].name, {
        httpOnly: true,
        maxAge: 86400,
      });

      cookie.set("permission", JSON.stringify(permissionsResponse.data), {
        httpOnly: true,
        maxAge: 86400,
      });

      return {
        status: 200,
        message: "Login successful",
      };
    } else {
      return {
        status: 401,
        message: "Invalid credentials",
      };
    }
  } catch (error) {
    console.error("Login error:", error);
    return {
      status: 500,
      message: "Failed to log in",
    };
  }
}
