"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_FILES, Files } from "@/types/files";
import { Berita, TABLE_BERITA } from "@/types/pengaturan-menu/berita";
import { DeleteFile } from "@/utils/DeleteFIle";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function DeleteBeritaFunction(id: number) {

  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  
  try {
    const existingContent = await apiClient.get<[Berita]>(
      `${TABLE_BERITA}?filter=id==${id}`
    );

    if (!existingContent.data) {
      return {
        status: 400,
        message: "Id not found",
      };
    }
  
    const relatedFiles = await apiClient.get<[Files]>(
      `${TABLE_FILES}?filter=table_name==berita;table_id==${id}`
    );

    for (const file of relatedFiles.data || []) {
      if (file.type != "embed_link") {
        await DeleteFile(file.path); 
      }
      // Hapus entri file dari tabel files
      await apiClient.delete(`${TABLE_FILES}?filter=id==${file.id}`);
    }

    await apiClient.delete(`${TABLE_BERITA}?filter=id==${id}`);
 
    revalidatePath("/admin/menuSettings/berita");
  } catch (error) {
    console.error("Failed to delete news article:", error);
    return {
      status: 400,
      message: "Failed to delete news article",
    };
  }
}
