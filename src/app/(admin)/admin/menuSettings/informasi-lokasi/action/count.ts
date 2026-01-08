"use server";

import { apiClient } from "@/lib/apiClient";
import { CountInfoLokasi,TABLE_INFO_LOKASI } from "@/types/pengaturan-menu/info_lokasi";
import { cookies } from "next/headers";

export async function GetInfoLokasiCount() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const response = await apiClient.get<CountInfoLokasi>(
    `${TABLE_INFO_LOKASI}/count`,
  );
  return {
    status: 200,
    message: "Get count successfully",
    data: response.data,
  };
}
