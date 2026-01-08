"use server";

import { apiClient } from "@/lib/apiClient";
import { Kecamatan, TABLE_KECAMATAN } from "@/types/wilayah/kecamatan";
import { cookies } from "next/headers";

export async function getListKecamatanByKabupaten(kabupaten_id: string) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.get<Kecamatan[]>(
      `${TABLE_KECAMATAN}?filter=kabupaten_id==${kabupaten_id}`
    );

    return {
      status: 200,
      message: "get kecamatan successfully",
      data: response.data,
    };
  } catch {
    return {
      status: 400,
      message: "Failed to get kecamatan",
    };
  }
}
