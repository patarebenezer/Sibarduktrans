"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KABUPATEN } from "@/types/wilayah/kabupaten";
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
    await apiClient.delete(`${TABLE_KABUPATEN}?filter=id==${id}`);

    revalidatePath("/kabupaten");

    return {
      status: 200,
      message: "Kabupaten deleted successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to deleted kabupaten",
    };
  }
}
