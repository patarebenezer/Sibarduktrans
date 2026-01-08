"use server";

import { apiClient } from "@/lib/apiClient";
import { CountBerita, TABLE_BERITA } from "@/types/pengaturan-menu/berita";
import { cookies } from "next/headers";

export async function GetBeritaCount() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const response = await apiClient.get<CountBerita>(
    `${TABLE_BERITA}/count`,
  );
  return {
    status: 200,
    message: "Get count successfully",
    data: response.data,
  };
}
