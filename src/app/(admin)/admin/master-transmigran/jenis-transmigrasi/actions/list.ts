"use server";

import { apiClient } from "@/lib/apiClient";
import {
 JenisTransmigrasi,
 TABLE_JENISTRANSMIGRASI,
} from "@/types/jenis_transmigrasi";
import { cookies } from "next/headers";

export async function getJenisTransmigrasi() {
 const idUser = cookies().get("id")?.value;

 if (!idUser) {
  return {
   status: 403,
   message: "Unauthorized",
  };
 }

 try {
  const response = await apiClient.post<JenisTransmigrasi[]>(
   `${TABLE_JENISTRANSMIGRASI}/_expand`,
   [
    {
     table: "users",
     fields: ["nama:createdBy"],
     on: ["created_by==id"],
    },
    {
     table: "users",
     withTable: "jenis_transmigrasi",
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
