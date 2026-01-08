"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KELURAHAN } from "@/types/wilayah/kelurahan";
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
  const data = rows
    .filter(
      (data) =>
        data[0] !== undefined && data[1] !== undefined && data[2] !== undefined
    )
    .map((data) => ({
      id: Number.parseInt(data[0]),
      kecamatan_id: Number.parseInt(data[1]),
      kelurahan: data[2].toString(),
      created_by: Number.parseInt(idUser as string),
      updated_by: Number.parseInt(idUser as string),
    }));

  try {
    await apiClient.post(`${TABLE_KELURAHAN}/bulk`, data);

    revalidatePath("/kelurahan");

    return {
      status: 200,
      message: "Import CSV Kelurahan successfully",
    };
  } catch (error) {
    return {
      status: 400,
      message: `Failed to import CSV kelurahan : ${(error as Error).message}`,
    };
  }
}
