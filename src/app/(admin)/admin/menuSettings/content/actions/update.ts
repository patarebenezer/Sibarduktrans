"use server";

import { apiClient } from "@/lib/apiClient";
import { Konten, TABLE_KONTEN } from "@/types/konten";
import { DeleteFile } from "@/utils/DeleteFIle";
import { UploadFile } from "@/utils/UploadFile";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function UpdateContent(formData: FormData, id: number) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const judul = formData.get("judul") as string;
  const deskripsi = formData.get("deskripsi") as string;
  const alamat_url = formData.get("alamat_url") as string;

  let foto_path = null;
  const file = formData.get("foto_path") as File | null;
  const folderName = `content`;

  const existingContent = await apiClient.get<Konten[]>(
    `${TABLE_KONTEN}?filter=id==${id}`
  );
  const oldFotoPath = existingContent.data?.[0]?.foto_path;

  if (file && file.size > 0 && file.name !== "undefined") {
    // Upload gambar baru
    const uploadResponse = await UploadFile(file, folderName);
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
  } else {
    foto_path = oldFotoPath;
  }

  try {
    await apiClient.patch(`${TABLE_KONTEN}?filter=id==${id}`, {
      judul,
      deskripsi,
      alamat_url,
      foto_path,
    });
  } catch (error) {
    return {
      status: 400,
      message: "Error fetching Konten:",
      error,
    };
  }
  redirect("/admin/menuSettings/content");
}
