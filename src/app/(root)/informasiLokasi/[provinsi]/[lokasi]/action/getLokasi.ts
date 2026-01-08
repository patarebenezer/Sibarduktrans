"use server";

import { apiClient } from "@/lib/apiClient";
import { Files, TABLE_FILES } from "@/types/files";
import { InfoLokasi, TABLE_INFO_LOKASI } from "@/types/pengaturan-menu/info_lokasi";

export const getHeroContentById = async (id: number) => {
  try {
    const response = await apiClient.post<InfoLokasi[]>(`${TABLE_INFO_LOKASI}/_expand?filter=id==${id}`,
      [
        {
          table: "provinsi",
          fields: ["provinsi:provinsi"],
          on: ["provinsi_id==id"],
        }
      ],
    );

    for (const location of response.data) {
      const photoProfileResponse = await apiClient.get(
        `${TABLE_FILES}?filter=table_name==info_lokasi;table_id==${location.id};column_name==foto_profil;type==image`
      );

      location.fotoProfil = photoProfileResponse.data[0].path;
    }

   // Check if response.data has elements
   if (response.data.length > 0) {
    const lokasiData = response.data[0]; // Get the first object from the array
    return {
      status: 200,
      message: "Get count successfully",
      data: lokasiData, // Return the object instead of an array
    };
  }

  // If no data, return a proper response
  return {
    status: 404,
    message: "Location not found",
    data: null,
  }
  } catch (error) {
    console.error("Error fetching Provinsi:", error);
    return {
      status: 400,
      message: "Failed to get content",
      data: null,  // Change to null for consistency
    };
  }
};


export const getVideoLokasi = async (id: number) => {
  try {
    const response = await apiClient.get<Files[]>(
      `${TABLE_FILES}?filter=table_name==info_lokasi;table_id==${id};type==video or type==embed_link`,
    );

    const Videos = response.data;

    return {
      status: 200,
      message: "get video successfully",
      data: Videos
    };
  } catch {
    return {
      status: 400,
      message: "Failed to get video",
    };
  }
};


export const getFotoLokasi = async (id: number) => {
  try {
    const response = await apiClient.get<Files[]>(
      `${TABLE_FILES}?filter=table_name==info_lokasi;table_id==${id};type==image;column_name=null=istrue`,
    );

    const Foto = response.data;

    return {
      status: 200,
      message: "get video successfully",
      data: Foto
    };
  } catch {
    return {
      status: 400,
      message: "Failed to get video",
    };
  }
};

export const getPdfLokasi = async (id: number) => {  
  try {
    const response = await apiClient.get<Files>(`${TABLE_FILES}?filter=table_name==info_lokasi;table_id==${id};type==dokumen`);

    const pdfFiles = response.data;

    return {
      status: 200,
      message: "Get PDF successfully",
      data: pdfFiles
    };
  } catch (error) {
    console.error("Error fetching PDF:", error);
    return {
      status: 400,
      message: "Failed to get PDF",
      data: null,
    };
  }
};

