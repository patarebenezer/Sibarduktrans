"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_AGAMA } from "@/types/agama";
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
    nama: formData.get("nama"),
    created_by: Number.parseInt(idUser as string),
    updated_by: Number.parseInt(idUser as string),
  };

  try {
    await apiClient.post(TABLE_AGAMA, data);

    revalidatePath("/agama");

    return {
      status: 200,
      message: "Agama created successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to create agama",
    };
  }
}
