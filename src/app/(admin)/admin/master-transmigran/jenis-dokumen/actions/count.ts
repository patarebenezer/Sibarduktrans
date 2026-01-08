"use server";

import { apiClient } from "@/lib/apiClient";
import {
  CountJenisDokumen,
  TABLE_JENIS_DOKUMEN,
} from "@/types/master-transmigran/jenis_dokumen";
import { cookies } from "next/headers";

export async function getJenisDokumenCount() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  const response = await apiClient.get<CountJenisDokumen>(
    `${TABLE_JENIS_DOKUMEN}/count`
  );
  return {
    status: 200,
    message: "Get count successfully",
    data: response.data,
  };
}
