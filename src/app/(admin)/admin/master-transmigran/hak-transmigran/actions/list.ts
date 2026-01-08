"use server";

import { apiClient } from "@/lib/apiClient";
import {
  HakTransmigran,
  TABLE_HAK_TRANSMIGRAN,
} from "@/types/master-transmigran/hak_transmigran";
import { cookies } from "next/headers";

export async function getHakTransmigran() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.post<HakTransmigran[]>(
      `${TABLE_HAK_TRANSMIGRAN}/_expand`,
      [
        {
          table: "users",
          fields: ["nama:createdBy"],
          on: ["created_by==id"],
        },
        {
          table: "users",
          withTable: "hak_transmigran",
          type: "LEFT",
          fields: ["nama:updatedBy"],
          on: ["updated_by==id"],
        },
      ]
    );

    return {
      status: 200,
      message: "Success",
      data: response.data,
    };
  } catch (error) {
    console.error(error);
    return {
      status: 400,
      message: error as string,
      data: [],
    };
  }
}
