"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_AGAMA } from "@/types/agama";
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
    nama: data[1],
    created_by: Number.parseInt(idUser as string),
    updated_by: Number.parseInt(idUser as string),
  }));

  try {
    await apiClient.post(`${TABLE_AGAMA}/bulk`, data);

    revalidatePath("/agama");

    return {
      status: 200,
      message: "Agama created successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to create agama",
    };
  }
}
