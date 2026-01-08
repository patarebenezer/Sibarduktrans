"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_PROVINSI } from "@/types/wilayah/provinsi";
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
    provinsi: formData.get("provinsi"),
    created_by: Number.parseInt(idUser as string),
    updated_by: Number.parseInt(idUser as string),
  };

  try {
    await apiClient.post(TABLE_PROVINSI, data);

    revalidatePath("/provinsi");

    return {
      status: 200,
      message: "Provinsi created successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to create provinsi",
    };
  }
}
