"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KECAMATAN } from "@/types/wilayah/kecamatan";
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
    kabupaten_id: formData.get("kabupaten_id"),
    kecamatan: formData.get("kecamatan"),
    updated_by: Number.parseInt(idUser as string),
    updated_at: new Date().toISOString(),
  };

  try {
    await apiClient.patch(`${TABLE_KECAMATAN}?filter=id==${id}`, data);

    revalidatePath("/kecamatan");

    return {
      status: 200,
      message: "Kecamatan updated successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to updated kecamatan",
    };
  }
}
