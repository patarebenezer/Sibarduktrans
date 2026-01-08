"use server";

import { apiClient } from "@/lib/apiClient";
import { Provinsi, TABLE_PROVINSI } from "@/types/wilayah/provinsi";
import { cookies } from "next/headers";

export async function getProvinsi(page: number = 1, limit: number = 10) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.post<Provinsi[]>(
      `${TABLE_PROVINSI}/_expand?offset=${
        (page - 1) * limit
      }&limit=${limit}&sort=id;desc`,
      [
        {
          table: "users",
          fields: ["nama:createdBy"],
          on: ["created_by==id"],
        },
        {
          table: "users",
          withTable: "provinsi",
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
