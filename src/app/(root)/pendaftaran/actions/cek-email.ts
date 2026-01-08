"use server";

import { apiClient } from "@/lib/apiClient";
import { CountUser, TABLE_USERS } from "@/types/users";

export async function cekEmail(email: string) {
  try {
    const response = await apiClient.get<CountUser>(
      `${TABLE_USERS}/count?filter=email==${email}`
    );

    return {
      status: 200,
      message: "Success",
      data: response.data,
    };
  } catch (error) {
    return {
      status: 400,
      message: (error as Error).message,
      data: {},
    };
  }
}
