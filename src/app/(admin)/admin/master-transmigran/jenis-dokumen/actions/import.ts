"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_JENIS_DOKUMEN } from "@/types/master-transmigran/jenis_dokumen";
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
    jenis: data[1],
    is_active: data[2] === "1" ? true : false,
    created_by: Number.parseInt(idUser as string),
    updated_by: Number.parseInt(idUser as string),
  }));

  try {
    await apiClient.post(`${TABLE_JENIS_DOKUMEN}/bulk`, data);

    revalidatePath("/jenis_dokumen");

    return {
      status: 200,
      message: "Import CSV dokumentasi administrasi successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to import CSV dokumentasi administrasi",
    };
  }
}
