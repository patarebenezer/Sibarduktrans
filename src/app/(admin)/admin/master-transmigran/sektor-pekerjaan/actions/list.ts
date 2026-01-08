"use server";

import { apiClient } from "@/lib/apiClient";
import {
 SektorPekerjaan,
 TABLE_SEKTORPEKERJAAN,
} from "@/types/sektor_pekerjaan";
import { cookies } from "next/headers";

export async function getSektorPekerjaan() {
 const idUser = cookies().get("id")?.value;

 if (!idUser) {
  return {
   status: 403,
   message: "Unauthorized",
  };
 }

 try {
  const response = await apiClient.post<SektorPekerjaan[]>(
   `${TABLE_SEKTORPEKERJAAN}/_expand`,
   [
    {
     table: "users",
     fields: ["nama:createdBy"],
     on: ["created_by==id"],
    },
    {
     table: "users",
     withTable: "sektor",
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
