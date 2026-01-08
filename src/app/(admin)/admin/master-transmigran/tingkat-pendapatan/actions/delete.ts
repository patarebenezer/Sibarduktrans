"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_TINGKATPENDAPATAN } from "@/types/tingkat_pendapatan";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function deletes(id: string) {
 const idUser = cookies().get("id")?.value;

 if (!idUser) {
  return {
   status: 403,
   message: "Unauthorized",
  };
 }

 try {
  await apiClient.delete(`${TABLE_TINGKATPENDAPATAN}?filter=id==${id}`);

  revalidatePath("/tingkat-pendapatan");

  return {
   status: 200,
   message: "Data deleted successfully",
  };
 } catch {
  return {
   status: 400,
   message: "Failed to create data",
  };
 }
}
