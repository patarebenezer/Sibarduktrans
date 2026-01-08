"use server";
import { apiClient } from "@/lib/apiClient";
import { Files,TABLE_FILES } from "@/types/files";
import { InfoLokasi, TABLE_INFO_LOKASI } from "@/types/pengaturan-menu/info_lokasi";
import { cookies } from "next/headers";

type LokasiResponse = InfoLokasi | { status: number; message: string };
type FileResponse = {
  status: number;
  message: string;
  data?: Files;
};

type FileMultipleResponse<T> = {
  status: number;
  message: string;
  data?: T;
};

export const getLokasiiById = async (
  id: number
): Promise<LokasiResponse | null> => {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.get<InfoLokasi[]>(
      `${TABLE_INFO_LOKASI}?filter=id==${id}`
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

export const getFotoProfil = async (
  id: number
): Promise<FileResponse> => {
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
        filter: `table_name==info_lokasi;table_id==${id};type==image;column_name==foto_profil`
      }
    });

    if (Array.isArray(response.data) && response.data.length > 0) {
      return {
        status: 200,
        message: "Success",
        data: response.data[0]
      };
    }

    return {
      status: 404,
      message: "No file found",
    };
  } catch (error) {
    console.error("Error fetching info lokasi:", error);
    return {
      status: 500,
      message: "Internal Server Error",
    };
  }
}

// get multiple file
export const getOldMultipleFiles = async (
  id: number,
  type: string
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
        filter: `table_name==info_lokasi;table_id==${id};type==${type}`,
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
        filter: `table_name==info_lokasi;table_id==${id};type==image;column_name=isnull=true`,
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