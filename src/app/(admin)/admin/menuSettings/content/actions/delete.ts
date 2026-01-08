"use server";

import { apiClient } from "@/lib/apiClient";
import { Konten, TABLE_KONTEN } from "@/types/konten";
import { DeleteFile } from "@/utils/DeleteFIle";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function DeleteContent(id: number) {

  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const existingContent = await apiClient.get<Konten[]>(
    `${TABLE_KONTEN}?filter=id==${id}`
  );
  const oldFotoPath = existingContent.data?.[0]?.foto_path;
  try {
    await apiClient.delete(`${TABLE_KONTEN}?filter=id==${id}`);
    if (oldFotoPath) {
      await DeleteFile(oldFotoPath);
    }
    revalidatePath("/admin/menuSettings/content");
  } catch (error) {
    console.error("Failed to delete content:", error);
    return {
      status: 400,
      message: "Failed to delete content",
    };
  }
}
