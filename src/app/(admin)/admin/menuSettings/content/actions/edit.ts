"use server";

import { apiClient } from "@/lib/apiClient";
import { Konten, TABLE_KONTEN } from "@/types/konten";
import { cookies } from "next/headers";

type KontenResponse = Konten | { status: number; message: string };

export const getKontenById = async (id: number): Promise<KontenResponse | null> => {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.get<Konten[]>(`${TABLE_KONTEN}?filter=id==${id}`);

    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data[0];
    }
    return null;
  } catch (error) {
    console.error("Error fetching Konten:", error);
    return null;
  }
};
