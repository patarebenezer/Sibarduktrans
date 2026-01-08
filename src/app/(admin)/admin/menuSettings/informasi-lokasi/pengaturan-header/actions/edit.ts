"use server";

import { apiClient } from "@/lib/apiClient";
import { Provinsi, TABLE_PROVINSI } from "@/types/wilayah/provinsi";
import { cookies } from "next/headers";

type ProvinsiResponse = Provinsi | { status: number; message: string };

export const getProvinsiById = async (
  id: number
): Promise<ProvinsiResponse | null> => {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.get<Provinsi[]>(
      `${TABLE_PROVINSI}?filter=id==${id}`
    );

    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data[0];
    }
    return null;
  } catch (error) {
    console.error("Error fetching Provinsi:", error);
    return null;
  }
};
