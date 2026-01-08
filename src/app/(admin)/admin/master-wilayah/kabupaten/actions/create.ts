"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KABUPATEN } from "@/types/wilayah/kabupaten";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function create(formData: FormData) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const data = {
    id: Number.parseInt(formData.get("id") as string),
    provinsi_id: Number.parseInt(formData.get("provinsi_id") as string),
    kabupaten: formData.get("kabupaten"),
    created_by: Number.parseInt(idUser as string),
    updated_by: Number.parseInt(idUser as string),
  };

  try {
    await apiClient.post(TABLE_KABUPATEN, data);

    revalidatePath("/kabupaten");

    return {
      status: 200,
      message: "Kabupaten created successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to create kabupaten",
    };
  }
}
