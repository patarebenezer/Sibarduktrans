"use server";

import { apiClient } from "@/lib/apiClient";
import {
 KepemilikianRumah,
 TABLE_KEPEMILIKANRUMAH,
} from "@/types/kepemilikan_rumah";
import { cookies } from "next/headers";

export async function getKepemilikanRumah() {
 const idUser = cookies().get("id")?.value;

 if (!idUser) {
  return {
   status: 403,
   message: "Unauthorized",
  };
 }

 try {
  const response = await apiClient.post<KepemilikianRumah[]>(
   `${TABLE_KEPEMILIKANRUMAH}/_expand`,
   [
    {
     table: "users",
     fields: ["nama:createdBy"],
     on: ["created_by==id"],
    },
    {
     table: "users",
     withTable: "kepemilikan_rumah",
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
