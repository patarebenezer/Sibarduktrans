"use server";

import { apiClient } from "@/lib/apiClient";
import { Kelurahan, TABLE_KELURAHAN } from "@/types/wilayah/kelurahan";
import { cookies } from "next/headers";

export async function getKelurahan(page: number = 1, limit: number = 10) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.post<Kelurahan[]>(
      `${TABLE_KELURAHAN}/_expand?offset=${
        (page - 1) * limit
      }&limit=${limit}&sort=id;desc`,
      [
        {
          table: "kecamatan",
          fields: ["kecamatan:nama_kecamatan", "kabupaten_id"],
          on: ["kecamatan_id==id"],
        },
        {
          table: "kabupaten",
          fields: ["provinsi_id"],
          on: ["kabupaten_id==id"],
        },
        {
          table: "users",
          fields: ["nama:createdBy"],
          on: ["created_by==id"],
        },
        {
          table: "users",
          withTable: "kelurahan",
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
