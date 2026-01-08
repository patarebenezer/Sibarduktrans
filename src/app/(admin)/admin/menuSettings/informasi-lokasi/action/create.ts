"use server";
import { apiClient } from "@/lib/apiClient";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { TABLE_INFO_LOKASI } from "@/types/pengaturan-menu/info_lokasi";
import { TABLE_FILES } from "@/types/files";
import { UploadFile } from "@/utils/UploadFile";

export async function CreateInfoLokasi(formData: FormData){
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


  try {
    const lokasi = await apiClient.post(
      TABLE_INFO_LOKASI,
      {
        provinsi_id,
        kabupaten_id,
        nama_lokasi,
        deskripsi,
        created_by,
        updated_by,
      },
    );

    const lokasiId = lokasi.data?.keys?.id;// Mengambil lokasiId dari respon
    if (!lokasiId) {
      return {
        status: 400,
        message: "Failed to get lokasi",
      };
    }


    const videoEntries = formData.getAll("video") as File[];
    const folderName = `info-lokasi`; 

    // video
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


    const linkEntries = formData.getAll("embed_link") as string[];
    // embedLink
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

    const fotoEntries = formData.getAll("foto") as File[];

    // video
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

    const dokumen = formData.get("dokumen") as File;
    if (dokumen.size > 0 && dokumen.name !== "undefined") {
      const uploadResponse = await UploadFile(dokumen, folderName);
      const uploadDokumen= await uploadResponse.json();
      
      if (uploadDokumen.status !== 200) {
        return {
          status: uploadDokumen.status,
          message: "Failed to upload icon",
        };
      }
      const dokumen_path = `${folderName}/${uploadDokumen.filename}`;
      await apiClient.post(TABLE_FILES, {
        table_name: "info_lokasi",
        table_id: lokasiId, 
        type: "dokumen",
        path: dokumen_path,
        created_by,
        updated_by,
      });
    }

    const fotoProfil = formData.get("foto_profil") as File;
    if (fotoProfil.size > 0 && fotoProfil.name !== "undefined") {
      const uploadResponse = await UploadFile(fotoProfil, folderName);
      const uploadProfil= await uploadResponse.json();
      
      if (uploadProfil.status !== 200) {
        return {
          status: uploadProfil.status,
          message: "Failed to upload icon",
        };
      }
      const profil_path = `${folderName}/${uploadProfil.filename}`;
      await apiClient.post(TABLE_FILES, {
        table_name: "info_lokasi",
        table_id: lokasiId, 
        column_name: "foto_profil",
        type: "image",
        path: profil_path,
        created_by,
        updated_by,
      });
    }

  } catch {
    return {
      status: 400,
      message: "Failed to create Header",
    };
  }
  await redirect("/admin/menuSettings/informasi-lokasi");

}
