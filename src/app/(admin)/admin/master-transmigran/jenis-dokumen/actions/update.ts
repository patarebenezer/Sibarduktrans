"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_JENIS_DOKUMEN } from "@/types/master-transmigran/jenis_dokumen";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function update(formData: FormData, id: number) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const data = {
    jenis: formData.get("jenis"),
    is_active: formData.get("is_active") == "on" ? true : false,
    updated_by: Number.parseInt(idUser as string),
  };

  try {
    await apiClient.patch(`${TABLE_JENIS_DOKUMEN}?filter=id==${id}`, data);

    revalidatePath("/jenis_dokumen");

    return {
      status: 200,
      message: "Dokumentasi administrasi updated successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to updated dokumentasi administrasi",
    };
  }
}
