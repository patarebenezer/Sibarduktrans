"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KECAMATAN } from "@/types/wilayah/kecamatan";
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
    kabupaten_id: Number.parseInt(formData.get("kabupaten_id") as string),
    kecamatan: formData.get("kecamatan"),
    created_by: Number.parseInt(idUser as string),
    updated_by: Number.parseInt(idUser as string),
  };

  try {
    await apiClient.post(TABLE_KECAMATAN, data);

    revalidatePath("/kecamatan");

    return {
      status: 200,
      message: "Kecamatan created successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to create kecamatan",
    };
  }
}
