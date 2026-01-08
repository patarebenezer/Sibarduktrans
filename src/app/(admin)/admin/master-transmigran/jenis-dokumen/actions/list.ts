"use server";

import { apiClient } from "@/lib/apiClient";
import {
  JenisDokumen,
  TABLE_JENIS_DOKUMEN,
} from "@/types/master-transmigran/jenis_dokumen";
import { cookies } from "next/headers";

export async function getJenisDokumen(page: number = 1, limit: number = 10) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.post<JenisDokumen[]>(
      `${TABLE_JENIS_DOKUMEN}/_expand?offset=${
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
          withTable: "jenis_dokumen",
          type: "LEFT",
          fields: ["nama:updatedBy"],
          on: ["updated_by==id"],
        },
      ]
    );

    return {
      status: 200,
      message: "get jenis dokumen successfully",
      data: response.data,
    };
  } catch {
    return {
      status: 400,
      message: "Failed to get jenis dokumen",
    };
  }
}
