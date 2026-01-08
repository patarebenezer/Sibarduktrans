"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KONTEN } from "@/types/konten";
import { UploadFile } from "@/utils/UploadFile";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function Create(formData: FormData) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const judul = formData.get("judul");
  const deskripsi = formData.get("deskripsi");
  const alamat_url = formData.get("alamat_url");
  const created_by = Number.parseInt(idUser as string);
  const updated_by = Number.parseInt(idUser as string);

  const file = formData.get("foto_path") as File | null;
  let foto_path: string | null = null;

  const folderName = `content`;

  if (!file || file.size === 0 || file.name === "undefined") {
    foto_path = null;
  } else {
    const uploadResponse = await UploadFile(file, folderName);
    const uploadData = await uploadResponse.json();

    if (uploadData.status !== 200) {
      return {
        status: uploadData.status,
        message: "Failed to upload file",
      };
    }
    foto_path = `${folderName}/${uploadData.filename}`;
  }

  try {
    await apiClient.post(TABLE_KONTEN, {
      judul,
      deskripsi,
      alamat_url,
      created_by,
      updated_by,
      foto_path,
    });
  } catch {
    return {
      status: 400,
      message: "Failed to create Konten",
    };
  }
  await redirect("/admin/menuSettings/content");
}
