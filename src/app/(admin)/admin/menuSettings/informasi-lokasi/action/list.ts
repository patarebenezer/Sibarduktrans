"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_FILES } from "@/types/files";
import { InfoLokasi ,TABLE_INFO_LOKASI } from "@/types/pengaturan-menu/info_lokasi";
import { cookies } from "next/headers";

export async function listLokasi(page: number = 1, limit: number = 10) {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.post<InfoLokasi[]>(
      `${TABLE_INFO_LOKASI}/_expand?offset=${
        (page - 1) * limit
      }&limit=${limit}`,
      [
        {
          table: "users",
          withTable: "info_lokasi",
          type: "LEFT",
          fields: ["nama:updatedBy"],
          on: ["updated_by==id"],
        },
        {
          table: "provinsi",
          withTable: "info_lokasi",
          type: "LEFT",
          fields: ["provinsi:provinsi"],
          on: ["provinsi_id==id"],
        },
        {
          table: "kabupaten",
          withTable: "info_lokasi",
          type: "LEFT",
          fields: ["kabupaten:kabupaten"],
          on: ["kabupaten_id==id"],
        }
      ]
    );


    const locations = response.data;

    // Count files for each info_lokasi
    for (const location of locations) {
      const fotoCountResponse = await apiClient.get(
        `${TABLE_FILES}/count?filter=table_name==info_lokasi;table_id==${location.id};type==image`
      );
      const videCountResponse = await apiClient.get(
        `${TABLE_FILES}/count?filter=table_name==info_lokasi;table_id==${location.id};type==video or type==embed_link`
      );
      location.fotoCount = fotoCountResponse.data.count;
      location.videoCount = videCountResponse.data.count;
    }

    return {
      status: response.status,
      data: locations,
    };
  } catch {
    return {
      status: 400,
      message: "Failed to get lokasi",
    };
  }
}
