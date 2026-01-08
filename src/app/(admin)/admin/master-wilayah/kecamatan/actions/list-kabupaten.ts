"use server";

import { apiClient } from "@/lib/apiClient";
import { Kabupaten, TABLE_KABUPATEN } from "@/types/wilayah/kabupaten";
import { cookies } from "next/headers";

export async function getListKabupatenByProv(provinsi_id: string) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.get<Kabupaten[]>(
      `${TABLE_KABUPATEN}?filter=provinsi_id==${provinsi_id}`
    );

    return {
      status: 200,
      message: "get kabupaten successfully",
      data: response.data,
    };
  } catch {
    return {
      status: 400,
      message: "Failed to get kabupaten",
    };
  }
}
