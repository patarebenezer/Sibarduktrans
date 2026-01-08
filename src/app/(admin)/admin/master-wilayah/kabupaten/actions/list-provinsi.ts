"use server";

import { apiClient } from "@/lib/apiClient";
import { Provinsi, TABLE_PROVINSI } from "@/types/wilayah/provinsi";
import { cookies } from "next/headers";

export async function getListProvinsiAll() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.get<Provinsi[]>(TABLE_PROVINSI);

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
