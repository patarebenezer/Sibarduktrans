"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KABUPATEN } from "@/types/wilayah/kabupaten";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function importCSV(rows: string[][]) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  rows.splice(0, 1);
  const data = rows.map((data) => ({
    id: Number.parseInt(data[0]),
    provinsi_id: Number.parseInt(data[1]),
    kabupaten: data[2].toString(),
    created_by: Number.parseInt(idUser as string),
    updated_by: Number.parseInt(idUser as string),
  }));

  try {
    await apiClient.post(`${TABLE_KABUPATEN}/bulk`, data);

    revalidatePath("/kabupaten");

    return {
      status: 200,
      message: "Import CSV Kabupaten successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to import CSV kabupaten",
    };
  }
}
