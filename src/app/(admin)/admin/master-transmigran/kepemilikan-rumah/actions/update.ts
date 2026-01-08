"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_KEPEMILIKANRUMAH } from "@/types/kepemilikan_rumah";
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
  await apiClient.patch(`${TABLE_KEPEMILIKANRUMAH}?filter=id==${id}`, data);

  revalidatePath("/kepemilikan-rumah");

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
