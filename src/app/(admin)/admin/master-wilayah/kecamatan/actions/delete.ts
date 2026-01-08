"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KECAMATAN } from "@/types/wilayah/kecamatan";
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
    await apiClient.delete(`${TABLE_KECAMATAN}?filter=id==${id}`);

    revalidatePath("/kecamatan");

    return {
      status: 200,
      message: "Kecamatan deleted successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to deleted kecamatan",
    };
  }
}
