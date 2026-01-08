"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_SEKTORPEKERJAAN } from "@/types/sektor_pekerjaan";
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
  await apiClient.post(TABLE_SEKTORPEKERJAAN, data);

  revalidatePath("/sektor-pekerjaan");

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
