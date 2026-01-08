"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_FILES } from "@/types/files";
import { TABLE_INFO_LOKASI } from "@/types/pengaturan-menu/info_lokasi";
import { Provinsi, TABLE_PROVINSI } from "@/types/wilayah/provinsi";

export async function getProvinsiLokasi(page: number = 1, limit: number = 12) {

  try {
    const response = await apiClient.post<Provinsi[]>(
      `${TABLE_PROVINSI}/_expand?offset=${
        (page - 1) * limit
      }&limit=${limit}&sort=id;desc`,
      [
      {
        table: "users",
        withTable: "provinsi",
        type: "LEFT",
        fields: ["nama:updatedBy"],
        on: ["updated_by==id"],
      },
      ]
    );

    const locations = response.data;

    for (const location of locations) {
      const fotoCountResponse = await apiClient.get(
        `${TABLE_FILES}/count?filter=table_name==info_lokasi;table_id==${location.id};type==image`
      );
      const videCountResponse = await apiClient.get(
        `${TABLE_FILES}/count?filter=table_name==info_lokasi;table_id==${location.id};type==video or type==embed_link`
      );
      const locationCountResponse = await apiClient.get(
        `${TABLE_INFO_LOKASI}/count?filter=provinsi_id==${location.id}`
      );

      location.fotoCount = fotoCountResponse.data.count;
      location.videoCount = videCountResponse.data.count;
      location.locationCount = locationCountResponse.data.count;
    }


    const filteredLocations = locations.filter(
      (location) => location.ikon_path != null || location.locationCount > 0
    );

    
    return {
      status: 200,
      message: "get provinsi successfully",
      data: filteredLocations
    };
  } catch {
    return {
      status: 400,
      message: "Failed to get provinsi",
    };
  }
}
