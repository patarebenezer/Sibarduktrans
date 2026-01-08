"use server";

import { apiClient } from "@/lib/apiClient";
import { Note, TABLE_NOTE } from "@/types/note";

export async function getNotes() {
  try {
    const response = await apiClient.get<Note[]>(TABLE_NOTE);

    return {
      status: 200,
      message: "Success",
      data: response.data,
    };
  } catch (error) {
    //   throw new Error(`Failed to fetch notes: ${String(error)}`);
    return {
      status: 400,
      message: (error as Error).message,
      data: [],
    };
  }
}
