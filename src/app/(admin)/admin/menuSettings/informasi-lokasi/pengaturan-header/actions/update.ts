"use server";

import { apiClient } from "@/lib/apiClient";
import { Provinsi, TABLE_PROVINSI } from "@/types/wilayah/provinsi";
import { DeleteFile } from "@/utils/DeleteFIle";
import { UploadFile } from "@/utils/UploadFile";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function updateHeader(formData: FormData, id: number) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  // foto
  let foto_path;
  const foto = formData.get("foto_path") as File | null;
  const folderName = `header-provinsi`;

  const existingContent = await apiClient.get<Provinsi[]>(
    `${TABLE_PROVINSI}?filter=id==${id}`
  );
  const oldFotoPath = existingContent.data?.[0]?.foto_path;

  if (foto && foto.size > 0 && foto.name !== "undefined") {
    // Upload gambar baru
    const uploadResponse = await UploadFile(foto, folderName);
    const uploadData = await uploadResponse.json();
    if (uploadData.status !== 200) {
      return {
        status: uploadData.status,
        message: "Failed to upload foto",
      };
    }
    foto_path = `${folderName}/${uploadData.filename}`;

    if (oldFotoPath) {
      await DeleteFile(oldFotoPath);
    }
  } else {
    foto_path = oldFotoPath;
  }

  // ikon
  let ikon_path;
  const ikon = formData.get("ikon_path") as File | null;

  const existingIkon = await apiClient.get<Provinsi[]>(
    `${TABLE_PROVINSI}?filter=id==${id}`
  );
  const oldIkonPath = existingIkon.data?.[0]?.ikon_path;

  if (ikon && ikon.size > 0 && ikon.name !== "undefined") {
    // Upload gambar baru
    const uploadResponse = await UploadFile(ikon, folderName);
    const uploadData = await uploadResponse.json();
    if (uploadData.status !== 200) {
      return {
        status: uploadData.status,
        message: "Failed to upload ikon",
      };
    }
    ikon_path = `${folderName}/${uploadData.filename}`;

    if (oldIkonPath) {
      await DeleteFile(oldIkonPath);
    }
  } else {
    ikon_path = oldIkonPath;
  }

  const updated_by = Number.parseInt(idUser as string);

  try {
    await apiClient.patch(`${TABLE_PROVINSI}?filter=id==${id}`, {
      ikon_path,
      foto_path,
      updated_by,
    });
  } catch (error) {
    return {
      status: 400,
      message: "Error fetching Konten:",
      error,
    };
  }
  redirect("/admin/menuSettings/informasi-lokasi/pengaturan-header");
}
