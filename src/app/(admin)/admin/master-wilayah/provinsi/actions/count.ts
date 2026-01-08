"use server";

import { apiClient } from "@/lib/apiClient";
import { CountProvinsi, TABLE_PROVINSI } from "@/types/wilayah/provinsi";
import { cookies } from "next/headers";

export async function getProvinsiCount() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const response = await apiClient.get<CountProvinsi>(
    `${TABLE_PROVINSI}/count`
  );
  return {
    status: 200,
    message: "Get count successfully",
    data: response.data,
  };
}
