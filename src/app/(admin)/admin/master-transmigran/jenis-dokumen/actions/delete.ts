"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_JENIS_DOKUMEN } from "@/types/master-transmigran/jenis_dokumen";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function deletes(id: string) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    await apiClient.delete(`${TABLE_JENIS_DOKUMEN}?filter=id==${id}`);

    revalidatePath("/jenis_dokumen");

    return {
      status: 200,
      message: "Dokumentasi administrasi deleted successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to deleted dokumentasi administrasi",
    };
  }
}
