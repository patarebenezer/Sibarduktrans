"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_INFO_LOKASI } from "@/types/pengaturan-menu/info_lokasi";
import { TABLE_PROVINSI } from "@/types/wilayah/provinsi";

type ProvinsiData = {
  id: number;
  ikon_path?: string;
  locationCount?: number;
};

export async function getProvinsiCount() {
  const response = await apiClient.get<ProvinsiData[]>(
    `${TABLE_PROVINSI}`
  );

  const Provinsi = response.data;

  for (const data of Provinsi) {
    const locationCountResponse = await apiClient.get(
      `${TABLE_INFO_LOKASI}/count?filter=provinsi_id==${data.id}`
    );
    data.locationCount = locationCountResponse.data.count;
  }

  const filteredProvinsi = Provinsi.filter(
    (provinsi) => !provinsi.ikon_path || (provinsi.locationCount ?? 0) > 0
  );

  const countProvinsi = filteredProvinsi.length;

  return {
    status: 200,
    message: "Get count successfully",
    data: countProvinsi,
  };
}
