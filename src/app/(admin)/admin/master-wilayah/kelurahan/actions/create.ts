"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KELURAHAN } from "@/types/wilayah/kelurahan";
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
    kecamatan_id: Number.parseInt(formData.get("kecamatan_id") as string),
    kelurahan: formData.get("kelurahan"),
    created_by: Number.parseInt(idUser as string),
    updated_by: Number.parseInt(idUser as string),
  };

  try {
    await apiClient.post(TABLE_KELURAHAN, data);

    revalidatePath("/kelurahan");

    return {
      status: 200,
      message: "Kelurahan created successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to create kelurahan",
    };
  }
}
