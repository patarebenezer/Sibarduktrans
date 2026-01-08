"use server";

import { apiClient } from "@/lib/apiClient";
import { DeleteFile } from "@/utils/DeleteFIle";
import { UploadFile } from "@/utils/UploadFile";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { Files, TABLE_FILES } from "@/types/files";
import { TABLE_BERITA } from "@/types/pengaturan-menu/berita";

export async function UpdateBerita(formData: FormData, beritaId: number, isDraft: boolean) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const created_by  = Number.parseInt(idUser as string);
  const updated_by = created_by;

  const judul = formData.get("judul");
  const kontributor = formData.get("kontributor");
  const artikel = formData.get("artikel");
  const deskripsi = formData.get("deskripsi");

  const fotoEntries = formData.getAll("fotoState") as File[];
  
  const deletedAllMediaIdsRaw = formData.get("deletedAllMediaIds") as string;
  
  let deletedAllMediaIds: number[] = [];

  const folderName = `berita`; 
  
  for (const foto of fotoEntries) {
    if (foto.size > 0 && foto.name !== "undefined") {
      const uploadResponse = await UploadFile(foto, folderName);
      const uploadData = await uploadResponse.json();
      if (uploadData.status !== 200) {
        return {
          status: uploadData.status,
          message: "Failed to upload foto",
        };
      }
      const foto_path = `${folderName}/${uploadData.filename}`;

      await apiClient.post(
        TABLE_FILES,
        {
          table_name: "berita",
          table_id: beritaId,
          type: "image",
          path: foto_path,
          updated_by,
        },
      );
    }
  }

  if (deletedAllMediaIdsRaw) {
    try {
      deletedAllMediaIds = JSON.parse(deletedAllMediaIdsRaw);      
      
      if (!Array.isArray(deletedAllMediaIds) || deletedAllMediaIds.some(id => typeof id !== "number")) {
        return {
          status: 400,
          message: "Invalid media IDs",
        };
      }

      for (const mediaId of deletedAllMediaIds) {
        try {

          // Dapatkan path file yang ingin dihapus berdasarkan ID-nya
          const mediaData = await apiClient.get<Files[]>(`${TABLE_FILES}?filter=id==${mediaId}`);
          const mediaPath = mediaData.data[0]?.path; 
          const mediaType = mediaData.data[0]?.type;

          if (mediaPath) {
            // Hapus file dari storage
            if (mediaType != "embed_link") {
              await DeleteFile(mediaPath);
            }
            // Hapus metadata dari database
            await apiClient.delete(`${TABLE_FILES}?filter=id==${mediaId}`);
          }
        } catch (error) {
          return {
            status: 400,
            message: "Failed to delete media",
            error,
          };
        }
      }
    } catch (err) {
      return {
        status: 400,
        message: "Failed to parse deleted media IDs",
        error: err,
      };
    }
  }
  
  try {
    await apiClient.patch(`${TABLE_BERITA}?filter=id==${beritaId}`, {
      judul,
      kontributor,
      deskripsi,
      artikel,
      is_publish: !isDraft,
      updated_by,
    });
  } catch (error) {
    return {
      status: 400,
      message: "Error fetching Berita:",
      error,
    };
  }
  redirect("/admin/menuSettings/berita");
}
