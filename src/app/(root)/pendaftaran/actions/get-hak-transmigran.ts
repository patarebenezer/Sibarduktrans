"use server";

import { apiClient } from "@/lib/apiClient";
import {
  HakTransmigran,
  TABLE_HAK_TRANSMIGRAN,
} from "@/types/master-transmigran/hak_transmigran";

export async function getHakTransmigran() {
  try {
    const response = await apiClient.get<HakTransmigran[]>(
      `${TABLE_HAK_TRANSMIGRAN}`
    );

    return {
      status: 200,
      message: "Success",
      data: response.data,
    };
  } catch (error) {
    return {
      status: 400,
      message: (error as Error).message,
      data: {},
    };
  }
}
