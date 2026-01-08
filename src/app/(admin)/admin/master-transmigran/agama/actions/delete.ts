"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_AGAMA } from "@/types/agama";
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
    await apiClient.delete(`${TABLE_AGAMA}?filter=id==${id}`);

    revalidatePath("/agama");

    return {
      status: 200,
      message: "Agama deleted successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to create agama",
    };
  }
}
