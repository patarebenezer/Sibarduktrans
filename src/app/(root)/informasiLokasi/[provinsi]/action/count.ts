"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_INFO_LOKASI } from "@/types/pengaturan-menu/info_lokasi";

export async function getLokasiCount(id: number) {
  try {
    const response = await apiClient.get<{count: number}>(
      `${TABLE_INFO_LOKASI}/count?filter=provinsi_id==${id}`
    );

    const data = response.data;

    return {
      status: 200,
      message: "Get count successfully",
      data: data.count || 0, // Ambil jumlah dengan menggunakan data.count
    };
  } catch (error) {
    console.error("Failed to fetch count:", error);
    return {
      status: 400,
      message: "Failed to get count",
      data: 0, // Kembalikan 0 jika terjadi kesalahan
    };
  }
}
