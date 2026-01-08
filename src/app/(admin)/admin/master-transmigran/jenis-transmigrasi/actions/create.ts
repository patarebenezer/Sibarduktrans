"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_JENISTRANSMIGRASI } from "@/types/jenis_transmigrasi";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function create(formData: FormData) {
 const idUser = cookies().get("id")?.value;

 if (!idUser) {
  return {
   status: 403,
   message: "Unauthorized",
  };
 }

 const data = {
  nama: formData.get("nama"),
  created_at: formData.get("created_at"),
 };

 try {
  await apiClient.post(TABLE_JENISTRANSMIGRASI, data);

  revalidatePath("/jenis-transmigrasi");

  return {
   status: 200,
   message: "Data created successfully",
  };
 } catch {
  return {
   status: 400,
   message: "Failed to create data",
  };
 }
}
