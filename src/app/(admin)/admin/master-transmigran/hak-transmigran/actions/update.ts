"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_HAK_TRANSMIGRAN } from "@/types/master-transmigran/hak_transmigran";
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
    deskripsi: formData.get("deskripsi"),
    updated_by: Number.parseInt(idUser as string),
    updated_at: new Date().toISOString(),
  };

  try {
    await apiClient.patch(`${TABLE_HAK_TRANSMIGRAN}?filter=id==${id}`, data);

    revalidatePath("/hak_transmigran");

    return {
      status: 200,
      message: "Hak transmigran updated successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to updated hak transmigran",
    };
  }
}
