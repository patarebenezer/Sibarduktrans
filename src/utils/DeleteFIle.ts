import path from "path";
import { unlink } from "fs/promises";

export const DeleteFile = async (fileWithPath: string) => {

  try {
    const filePath = path.join(process.cwd(), "storage", fileWithPath); 
    await unlink(filePath); 
    console.log("File deleted successfully:", filePath);
    return { Message: "File deleted successfully", status: 200 };
  } catch (error) {
    console.log("Error deleting file:", error);
    return { Message: "Failed to delete file", status: 500 };
  }
};
