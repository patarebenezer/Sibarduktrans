"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_PROVINSI } from "@/types/wilayah/provinsi";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function deletes(id: string) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    await apiClient.delete(`${TABLE_PROVINSI}?filter=id==${id}`);

    revalidatePath("/provinsi");

    return {
      status: 200,
      message: "Provinsi deleted successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to deleted provinsi",
    };
  }
}
