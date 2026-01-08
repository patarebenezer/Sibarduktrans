"use server";

import { apiClient } from "@/lib/apiClient";
import { DeleteFile } from "@/utils/DeleteFIle";
import { UploadFile } from "@/utils/UploadFile";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { Files, TABLE_FILES } from "@/types/files";
import { TABLE_INFO_LOKASI } from "@/types/pengaturan-menu/info_lokasi";

export async function UpdateInfoLokasi(formData: FormData, lokasiId: number) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const created_by  = Number.parseInt(idUser as string);
  const updated_by = created_by;

  const provinsi_id = formData.get("provinsi_id");
  const kabupaten_id = formData.get("kabupaten_id");
  const nama_lokasi = formData.get("nama_lokasi");
  const deskripsi = formData.get("deskripsi");

  const videoEntries = formData.getAll("videoState") as File[];
  const linkEntries = formData.getAll("embedState") as string[];
  const fotoEntries = formData.getAll("fotoState") as File[];
  
  const fotoProfil = formData.get("foto_profil") as File;
  const dokumen = formData.get("dokumen") as File;

  const deletedAllMediaIdsRaw = formData.get("deletedAllMediaIds") as string;
  
  let deletedAllMediaIds: number[] = [];

  const folderName = `info-lokasi`; 
  
  

  for (const file of videoEntries) {
    if (file.size > 0 && file.name !== "undefined") {
      const uploadResponse = await UploadFile(file, folderName);
      const uploadData = await uploadResponse.json();
      if (uploadData.status !== 200) {
        return {
          status: uploadData.status,
          message: "Failed to upload video",
        };
      }
      const video_path = `${folderName}/${uploadData.filename}`;

      await apiClient.post(
        TABLE_FILES,
        {
          table_name: "info_lokasi",
          table_id: lokasiId,
          type: "video",
          path: video_path,
          created_by,
          updated_by,
        },
      );
    }
  }

  for (const link of linkEntries) {
    if (link && link.trim() !== "") {
      await apiClient.post(
        TABLE_FILES,
        {
          table_name: "info_lokasi",
          table_id: lokasiId,
          type: "embed_link",
          path: link,
          created_by,
          updated_by,
        },
      );
    }
  }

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
          table_name: "info_lokasi",
          table_id: lokasiId,
          type: "image",
          path: foto_path,
          created_by,
          updated_by,
        },
      );
    }
  }

  // update old embed links 
  const oldlinkEntries: { [key: number]: string } = {};
  formData.forEach((value, key) => {
    const match = key.match(/^UpdateOldEmbedLink\[(\d+)\]$/);
    if (match) {
      const id = parseInt(match[1]);
      oldlinkEntries[id] = value as string;
    }
  }); 

  for (const [id, link] of Object.entries(oldlinkEntries)) {
    if (link && link.trim() !== "") {
      try { 
        const response = await apiClient.get(`${TABLE_FILES}?filter=id==${id}`);
        if (response.data.length > 0) {
          await apiClient.patch(`${TABLE_FILES}?filter=id==${id}`, {
            path: link,
            updated_by,
          });
        } else {
          console.warn(`Data with id ${id} not found. Skipping update.`);
        }
      } catch (error) {
        return {
          status: 400,
          message: `Error updating embed link with id ${id}:`,
          error,
        };
      }
    }
  }


  let foto_path;
  if (fotoProfil && fotoProfil.size > 0 && fotoProfil.name !== "undefined") {
    const existingContent = await apiClient.get<Files[]>(
      `${TABLE_FILES}?filter=table_name==info_lokasi;table_id==${lokasiId};type==image;column_name==foto_profil`
    );
    const oldFotoPath = existingContent.data?.[0]?.path;
  
    // Upload gambar baru
    const uploadResponse = await UploadFile(fotoProfil, folderName);
    const uploadData = await uploadResponse.json();
    if (uploadData.status !== 200) {
      return {
        status: uploadData.status,
        message: "Failed to upload file",
      };
    }
    foto_path = `${folderName}/${uploadData.filename}`;

    if (oldFotoPath) {
      await DeleteFile(oldFotoPath);
    }

    try {
      await apiClient.patch(`${TABLE_FILES}?filter=table_name==info_lokasi;table_id==${lokasiId};type==image;column_name==foto_profil`, {
        path: foto_path,
        updated_by,
      });
    } catch (error) {
      return {
        status: 400,
        message: "Error fetching updating photo profile:",
        error,
      };
    }
  }

  let dokumen_path;
  if (dokumen && dokumen.size > 0 && dokumen.name !== "undefined") {
    const existingContent = await apiClient.get<Files[]>(
      `${TABLE_FILES}?filter=table_name==info_lokasi;table_id==${lokasiId};type==dokumen`
    );
    const oldDokumenPath = existingContent.data?.[0]?.path;
  
    // Upload gambar baru
    const uploadResponse = await UploadFile(dokumen, folderName);
    const uploadData = await uploadResponse.json();
    if (uploadData.status !== 200) {
      return {
        status: uploadData.status,
        message: "Failed to upload file",
      };
    }
    dokumen_path = `${folderName}/${uploadData.filename}`;
 
    if (oldDokumenPath) {
      await DeleteFile(oldDokumenPath);
    }

    try {
      await apiClient.patch(`${TABLE_FILES}?filter=table_name==info_lokasi;table_id==${lokasiId};type==dokumen`, {
        path: dokumen_path,
        updated_by,
      });
    } catch (error) {
      return {
        status: 400,
        message: "Error fetching updating dokumen:",
        error,
      };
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
    await apiClient.patch(`${TABLE_INFO_LOKASI}?filter=id==${lokasiId}`, {
      provinsi_id,
      kabupaten_id,
      nama_lokasi,
      deskripsi,
      updated_by,
    });
  } catch (error) {
    return {
      status: 400,
      message: "Error fetching Konten:",
      error,
    };
  }
  redirect("/admin/menuSettings/informasi-lokasi");
}
