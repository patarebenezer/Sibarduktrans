"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_FILES, Files } from "@/types/files";
import { TABLE_INFO_LOKASI, InfoLokasi } from "@/types/pengaturan-menu/info_lokasi";
import { DeleteFile } from "@/utils/DeleteFIle";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function DeleteLokasiFunction(id: number) {

  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  
  try {
    const existingContent = await apiClient.get<[InfoLokasi]>(
      `${TABLE_INFO_LOKASI}?filter=id==${id}`
    );

    if (!existingContent.data) {
      return {
        status: 400,
        message: "Id not found",
      };
    }
  
    const relatedFiles = await apiClient.get<[Files]>(
      `${TABLE_FILES}?filter=table_name==info_lokasi;table_id==${id}`
    );

    for (const file of relatedFiles.data || []) {
      if (file.type != "embed_link") {
        await DeleteFile(file.path); 
      }
      // Hapus entri file dari tabel files
      await apiClient.delete(`${TABLE_FILES}?filter=id==${file.id}`);
    }

    await apiClient.delete(`${TABLE_INFO_LOKASI}?filter=id==${id}`);
 
    revalidatePath("/admin/menuSettings/informasi-lokasi");
  } catch (error) {
    console.error("Failed to delete content:", error);
    return {
      status: 400,
      message: "Failed to delete content",
    };
  }
}
