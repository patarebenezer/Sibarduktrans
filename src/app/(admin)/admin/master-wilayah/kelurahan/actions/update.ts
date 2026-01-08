"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KELURAHAN } from "@/types/wilayah/kelurahan";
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
    kecamatan_id: formData.get("kecamatan_id"),
    kelurahan: formData.get("kelurahan"),
    updated_by: Number.parseInt(idUser as string),
    updated_at: new Date().toISOString(),
  };

  try {
    await apiClient.patch(`${TABLE_KELURAHAN}?filter=id==${id}`, data);

    revalidatePath("/kelurahan");

    return {
      status: 200,
      message: "Kelurahan updated successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to updated kelurahan",
    };
  }
}
