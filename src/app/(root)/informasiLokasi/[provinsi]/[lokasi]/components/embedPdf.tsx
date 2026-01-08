import { getPdfLokasi } from "@/app/(root)/informasiLokasi/[provinsi]/[lokasi]/action/getLokasi";
import { Files } from "@/types/files";
import React from "react";

interface Props {
  lokasiId: number;
}


export default async function EmbedPdf({ lokasiId }: Props) {
  try {
    const response = await getPdfLokasi(lokasiId);

    if (response.status === 200 && response.data && Array.isArray(response.data) && response.data.length > 0) {
      return listEmbedFileComponent(response.data[0] as Files);
    } else {
      console.warn("No valid PDF files found in the response.");
      return <div></div>;
    }
  } catch (error) {
    console.error("Error fetching PDF files:", error);
    return <div></div>;
  }
}

const listEmbedFileComponent = (embedFile: Files) => {
  return (
    <div className="px-5 lg:px-20 mb-20">
    <iframe
      src={`/api/getFile?path=${encodeURIComponent(embedFile.path)}`}
      width="100%"
      height="500px"
    ></iframe>
    </div>
  );
};
