"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KEPEMILIKANRUMAH } from "@/types/kepemilikan_rumah";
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
  await apiClient.delete(`${TABLE_KEPEMILIKANRUMAH}?filter=id==${id}`);

  revalidatePath("/kepemilikan-rumah");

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
