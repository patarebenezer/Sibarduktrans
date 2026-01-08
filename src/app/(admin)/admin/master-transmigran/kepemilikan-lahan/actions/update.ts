"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KEPEMILIKANLAHAN } from "@/types/kepemilikan_lahan";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function update(formData: FormData, id: number) {
 const idUser = cookies().get("id")?.value;

 if (!idUser) {
  return {
   status: 403,
   message: "Unauthorized",
  };
 }

 const data = {
  nama: formData.get("nama"),
  updated_by: Number.parseInt(idUser as string),
 };

 try {
  await apiClient.patch(`${TABLE_KEPEMILIKANLAHAN}?filter=id==${id}`, data);

  revalidatePath("/kepemilikan-lahan");

  return {
   status: 200,
   message: "Data updated successfully",
  };
 } catch {
  return {
   status: 400,
   message: "Failed to updated data",
  };
 }
}
