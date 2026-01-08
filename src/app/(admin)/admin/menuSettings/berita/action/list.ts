"use server";

import { apiClient } from "@/lib/apiClient";
import { Berita, TABLE_BERITA } from "@/types/pengaturan-menu/berita";
import { cookies } from "next/headers";

export async function listBerita(page: number = 1, limit: number = 10) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.post<Berita[]>(
      `${TABLE_BERITA}/_expand?offset=${
        (page - 1) * limit
      }&limit=${limit}`,
      [
        {
          table: "users",
          withTable: "berita",
          type: "LEFT",
          fields: ["nama:updatedBy"],
          on: ["updated_by==id"],
        },
      ]
    );

    return {
      status: response.status,
      data: response.data,
    };
  } catch {
    return {
      status: 400,
      message: "Failed to get berita",
    };
  }
}
