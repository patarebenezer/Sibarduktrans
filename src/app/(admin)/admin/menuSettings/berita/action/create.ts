"use server";
import { apiClient } from "@/lib/apiClient";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { TABLE_FILES } from "@/types/files";
import { UploadFile } from "@/utils/UploadFile";
import { TABLE_BERITA } from "@/types/pengaturan-menu/berita";

export async function CreateBerita(formData: FormData, isDraft: boolean){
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
  const deskripsi = formData.get("deskripsi");
  const artikel = formData.get("artikel");


  try {
    const berita = await apiClient.post(
      TABLE_BERITA,
      {
        judul,
        kontributor,
        deskripsi,
        artikel,
        is_publish: !isDraft,
        created_by,
        updated_by,
      },
    );

    const beritaId = berita.data?.keys?.id;// Mengambil beritaId dari respon
    if (!beritaId) {
      return {
        status: 400,
        message: "Failed to get berita",
      };
    }

    const folderName = `berita`; 
    const fotoEntries = formData.getAll("foto") as File[];

    // video
    for (const foto of fotoEntries) {
      if (foto.size > 0 && foto.name !== "undefined") {
        const uploadResponse = await UploadFile(foto, folderName);
        const uploadData = await uploadResponse.json();
        if (uploadResponse.status !== 200) {
          console.log("Failed to upload foto");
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
            created_by,
            updated_by,
          },
        );
      }
    }

  } catch {
    return {
      status: 400,
      message: "Failed to create Header",
    };
  }
  await redirect("/admin/menuSettings/berita");
}
