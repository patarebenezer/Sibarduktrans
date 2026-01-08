"use server";

import { apiClient } from "@/lib/apiClient";
import { Kecamatan, TABLE_KECAMATAN } from "@/types/wilayah/kecamatan";
import { cookies } from "next/headers";

export async function getKecamatan(page: number = 1, limit: number = 10) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.post<Kecamatan[]>(
      `${TABLE_KECAMATAN}/_expand?offset=${
        (page - 1) * limit
      }&limit=${limit}&sort=id;desc`,
      [
        {
          table: "kabupaten",
          fields: ["kabupaten:nama_kabupaten", "provinsi_id"],
          on: ["kabupaten_id==id"],
        },
        {
          table: "users",
          fields: ["nama:createdBy"],
          on: ["created_by==id"],
        },
        {
          table: "users",
          withTable: "kecamatan",
          type: "LEFT",
          fields: ["nama:updatedBy"],
          on: ["updated_by==id"],
        },
      ]
    );

    return {
      status: 200,
      message: "get provinsi successfully",
      data: response.data,
    };
  } catch {
    return {
      status: 400,
      message: "Failed to get provinsi",
    };
  }
}
