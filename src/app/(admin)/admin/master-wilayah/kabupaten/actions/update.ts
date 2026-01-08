"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KABUPATEN } from "@/types/wilayah/kabupaten";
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
    provinsi_id: formData.get("provinsi_id"),
    kabupaten: formData.get("kabupaten"),
    updated_by: Number.parseInt(idUser as string),
  };

  try {
    await apiClient.patch(`${TABLE_KABUPATEN}?filter=id==${id}`, data);

    revalidatePath("/kabupaten");

    return {
      status: 200,
      message: "Kabupaten updated successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to updated kabupaten",
    };
  }
}
