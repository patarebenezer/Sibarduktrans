import { NextResponse } from "next/server";
import path from "path";
import { writeFile, mkdir } from "fs/promises";

export const UploadFile = async (file: File, folder: string) => {
  const originalFilename = file.name.replaceAll(" ", "_");
  const folderPath = path.join(process.cwd(), "storage", folder); // Tentukan path folder

  // create folder
  try {
    await mkdir(folderPath, { recursive: true });
  } catch (error) {
    console.log("Error creating folder: ", error);
    return NextResponse.json({ Message: "Failed to create folder", status: 500 });
  }

  const timestamp = Date.now();
  const filename = `${timestamp}_${originalFilename}`;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = new Uint8Array(arrayBuffer);

  try {
    const uploadPath = path.join(folderPath, filename); // Tentukan path file dalam folder
    await writeFile(uploadPath, buffer);
    return NextResponse.json({ Message: "Success", status: 200, filename: filename });
  } catch (error) {
    console.log("Error occured ", error);
    return NextResponse.json({ Message: "Failed", status: 500});
  }
};
