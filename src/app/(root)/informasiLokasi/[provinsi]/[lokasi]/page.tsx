import EmbedPdf from "@/app/(root)/informasiLokasi/[provinsi]/[lokasi]/components/embedPdf";
import HeroLokasi from "@/app/(root)/informasiLokasi/[provinsi]/[lokasi]/components/hero";
import ListFoto from "@/app/(root)/informasiLokasi/[provinsi]/[lokasi]/components/listFoto";
import ListVideo from "@/app/(root)/informasiLokasi/[provinsi]/[lokasi]/components/listVIdeo";

type LokasiParams = {
  provinsi: string;
  lokasi: string;
};


export default function DetailLokasi({
  params,
}: {
  params: LokasiParams; // Pastikan untuk mendefinisikan tipe params
}) {

  const parsedLokasiId = Number(params.lokasi);
  return (
    <>
      <HeroLokasi lokasiId={parsedLokasiId} />
      <ListVideo lokasiId={parsedLokasiId} />
      <ListFoto lokasiId={parsedLokasiId}/>
      <EmbedPdf lokasiId={parsedLokasiId}/>
    </>
  );
}
