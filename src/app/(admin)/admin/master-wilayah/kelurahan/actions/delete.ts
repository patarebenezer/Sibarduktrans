"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KELURAHAN } from "@/types/wilayah/kelurahan";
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
    await apiClient.delete(`${TABLE_KELURAHAN}?filter=id==${id}`);

    revalidatePath("/kelurahan");

    return {
      status: 200,
      message: "Kelurahan deleted successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to deleted kelurahan",
    };
  }
}
