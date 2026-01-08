"use server";

import { apiClient } from "@/lib/apiClient";
import { CountKecamatan, TABLE_KECAMATAN } from "@/types/wilayah/kecamatan";
import { cookies } from "next/headers";

export async function getKecamatanCount() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const response = await apiClient.get<CountKecamatan>(
    `${TABLE_KECAMATAN}/count`
  );
  return {
    status: 200,
    message: "Get count successfully",
    data: response.data,
  };
}
