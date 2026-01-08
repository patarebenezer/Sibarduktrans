"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_PROVINSI } from "@/types/wilayah/provinsi";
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
    provinsi: formData.get("provinsi"),
    updated_by: Number.parseInt(idUser as string),
  };

  try {
    await apiClient.patch(`${TABLE_PROVINSI}?filter=id==${id}`, data);

    revalidatePath("/provinsi");

    return {
      status: 200,
      message: "Provinsi updated successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to updated provinsi",
    };
  }
}
