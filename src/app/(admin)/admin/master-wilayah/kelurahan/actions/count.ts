"use server";

import { apiClient } from "@/lib/apiClient";
import { CountKelurahan, TABLE_KELURAHAN } from "@/types/wilayah/kelurahan";
import { cookies } from "next/headers";

export async function getKelurahanCount() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const response = await apiClient.get<CountKelurahan>(
    `${TABLE_KELURAHAN}/count`
  );
  return {
    status: 200,
    message: "Get count successfully",
    data: response.data,
  };
}
