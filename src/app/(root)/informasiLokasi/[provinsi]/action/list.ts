"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_FILES } from "@/types/files";
import { InfoLokasi, TABLE_INFO_LOKASI } from "@/types/pengaturan-menu/info_lokasi";

export async function getListLokasi(id: number ,page: number = 1, limit: number = 12) {

  try {
    const response = await apiClient.get<InfoLokasi[]>(
      `${TABLE_INFO_LOKASI}?filter=provinsi_id==${id}&offset=${
        (page - 1) * limit
      }&limit=${limit}&sort=id;desc`,
    );

    const locations = response.data;

    for (const location of locations) {
      const fotoCountResponse = await apiClient.get(
        `${TABLE_FILES}/count?filter=table_name==info_lokasi;table_id==${location.id};type==image;column_name=null=istrue`
      );
      const videCountResponse = await apiClient.get(
        `${TABLE_FILES}/count?filter=table_name==info_lokasi;table_id==${location.id};type==video or type==embed_link`
      );
      const photoProfileResponse = await apiClient.get(
        `${TABLE_FILES}?filter=table_name==info_lokasi;table_id==${location.id};column_name==foto_profil;type==image`
      );

      location.fotoCount = fotoCountResponse.data.count;
      location.videoCount = videCountResponse.data.count;
      location.fotoProfil = photoProfileResponse.data[0].path;
    }

    return {
      status: 200,
      message: "get provinsi successfully",
      data: locations
    };
  } catch {
    return {
      status: 400,
      message: "Failed to get provinsi",
    };
  }
}
