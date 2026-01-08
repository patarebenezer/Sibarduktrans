"use server";

import { apiClient } from "@/lib/apiClient";
import { Provinsi, TABLE_PROVINSI } from "@/types/wilayah/provinsi";
import { DeleteFile } from "@/utils/DeleteFIle";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function deleteHeader(id: string) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const existingContent = await apiClient.get<Provinsi[]>(
    `${TABLE_PROVINSI}?filter=id==${id}`
  );
  const oldFotoPath = existingContent.data?.[0]?.foto_path;
  const oldIkonPath = existingContent.data?.[0]?.ikon_path;

  const foto_path = null;
  const ikon_path = null;
  const updated_by = Number.parseInt(idUser as string);

  try {
    await apiClient.patch(`${TABLE_PROVINSI}?filter=id==${id}`, {
      ikon_path,
      foto_path,
      updated_by,
    });

    if (oldFotoPath) {
      await DeleteFile(oldFotoPath);
    }

    if (oldIkonPath) {
      await DeleteFile(oldIkonPath);
    }

    revalidatePath("/admin/menuSettings/informasi-lokasi/pengaturan-header");
    return {
      status: 200,
      message: "Header deleted successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to deleted Header",
    };
  }
}
