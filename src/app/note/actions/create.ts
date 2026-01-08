"use server";

import { apiClient } from "@/lib/apiClient";
import { TABLE_NOTE } from "@/types/note";
import { revalidatePath } from "next/cache";

export async function create(formData: FormData) {
  const data = {
    content: formData.get("content"),
  };

  try {
    await apiClient.post(TABLE_NOTE, data);

    revalidatePath("/note");

    return {
      status: 200,
      message: "Note created successfully",
    };
  } catch {
    return {
      status: 400,
      message: "Failed to create note",
    };
  }
}
