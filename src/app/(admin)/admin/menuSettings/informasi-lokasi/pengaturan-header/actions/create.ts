"use server";
import { apiClient } from "@/lib/apiClient";
import { TABLE_PROVINSI } from "@/types/wilayah/provinsi";
import { UploadFile } from "@/utils/UploadFile";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function CreateHeader(formData: FormData) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const provinsi_id = formData.get("provinsi");
  const updated_by = Number.parseInt(idUser as string);

  const fotoFile = formData.get("foto_path") as File | null;
  let foto_path: string | null = null;

  const folderName = `header-provinsi`;

  if (!fotoFile || fotoFile.size === 0 || fotoFile.name === "undefined") {
    foto_path = null;
  } else {
    const uploadResponse = await UploadFile(fotoFile, folderName);
    const uploadData = await uploadResponse.json();

    if (uploadData.status !== 200) {
      return {
        status: uploadData.status,
        message: "Failed to upload foto",
      };
    }
    foto_path = `${folderName}/${uploadData.filename}`;
  }

  const ikonFile = formData.get("ikon_path") as File | null;
  let ikon_path: string | null = null;

  if (!ikonFile || ikonFile.size === 0 || ikonFile.name === "undefined") {
    ikon_path = null;
  } else {
    const uploadResponse = await UploadFile(ikonFile, folderName);
    const uploadData = await uploadResponse.json();

    if (uploadData.status !== 200) {
      return {
        status: uploadData.status,
        message: "Failed to upload icon",
      };
    }
    ikon_path = `${folderName}/${uploadData.filename}`;
  }

  try {
    await apiClient.patch(
      TABLE_PROVINSI,
      {
        ikon_path,
        foto_path,
        updated_by,
      },
      {
        params: {
          filter: `id==${provinsi_id}`,
        },
      }
    );
  } catch {
    return {
      status: 400,
      message: "Failed to create Header",
    };
  }
  await redirect("/admin/menuSettings/informasi-lokasi/pengaturan-header");
}
