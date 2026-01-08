"use server";

import { apiClient } from "@/lib/apiClient";
import { Provinsi, TABLE_PROVINSI } from "@/types/wilayah/provinsi";
import { cookies } from "next/headers";

export async function getProvinsi() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const response = await apiClient.get<Provinsi[]>(`${TABLE_PROVINSI}`, {
    params: {
      filter: "ikon_path=isnull=true;foto_path=isnull=true",
    },
  });
  return {
    status: response.status,
    data: response.data,
  };
}
