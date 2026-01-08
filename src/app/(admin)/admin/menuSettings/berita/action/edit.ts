"use server";
import { apiClient } from "@/lib/apiClient";
import { Files,TABLE_FILES } from "@/types/files";
import { Berita, TABLE_BERITA } from "@/types/pengaturan-menu/berita";
import { cookies } from "next/headers";

type BeritaResponse = Berita | { status: number; message: string };

type FileMultipleResponse<T> = {
  status: number;
  message: string;
  data?: T;
};

export const getBeritaById = async (
  id: number
): Promise<BeritaResponse | null> => {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.get<Berita[]>(
      `${TABLE_BERITA}?filter=id==${id}`
    );

    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data[0];
    }
    return null;
  } catch (error) {
    console.error("Error fetching info lokasi:", error);
    return null;
  }
}


export const getOldMultipleFoto = async (
  id: number
): Promise<FileMultipleResponse<Files[]>> => {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.get<Files[]>(`${TABLE_FILES}`, {
      params: {
        filter: `table_name==berita;table_id==${id};type==image;column_name=isnull=true`,
      },
    });

    if (response) {
      return {
        status: 200,
        message: "Success",
        data: response.data,
      };
    }

    return {
      status: 404,
      message: "No file found",
    };
  } catch (error) {
    console.error("Error fetching info:", error);
    return {
      status: 500,
      message: "Internal Server Error",
    };
  }
};