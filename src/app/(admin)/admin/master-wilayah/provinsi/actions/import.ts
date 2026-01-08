"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_PROVINSI } from "@/types/wilayah/provinsi";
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
    provinsi: data[1],
    is_provinsi_asal: data[2] === "1" ? true : false,
    is_provinsi_tujuan: data[3] === "1" ? true : false,
    created_by: Number.parseInt(idUser as string),
    updated_by: Number.parseInt(idUser as string),
  }));

  try {
    await apiClient.post(`${TABLE_PROVINSI}/bulk`, data);

    revalidatePath("/provinsi");

    return {
      status: 200,
      message: "Import CSV Provinsi successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to import CSV provinsi",
    };
  }
}
