"use server";

import { apiClient } from "@/lib/apiClient";
import { CountKabupaten, TABLE_KABUPATEN } from "@/types/wilayah/kabupaten";
import { cookies } from "next/headers";

export async function getKabupatenCount() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const response = await apiClient.get<CountKabupaten>(
    `${TABLE_KABUPATEN}/count`
  );
  return {
    status: 200,
    message: "Get count successfully",
    data: response.data,
  };
}
