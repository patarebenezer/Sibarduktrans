import { getHakTransmigran } from "@/app/(root)/pendaftaran/actions/get-hak-transmigran";
import { HakTransmigran } from "@/types/master-transmigran/hak_transmigran";
import parse from "html-react-parser";
import { useEffect, useState } from "react";

interface HakWargaTransmigranProps {
  nextStep: () => void;
  prevStep: () => void;
}

const HakWargaTransmigran: React.FC<HakWargaTransmigranProps> = ({
  nextStep,
  prevStep,
}) => {
  const [hakTransmigran, setHakTransmigran] = useState<HakTransmigran | null>(
    null
  );

  useEffect(() => {
    const fetchHakTransmigran = async () => {
      const response = await getHakTransmigran();
      if (response.status == 200) {
        const data = response.data as HakTransmigran[];

        setHakTransmigran(data[0]);
      }
    };

    if (hakTransmigran == null) {
      fetchHakTransmigran();
    }
  });

  return (
    <div className="mx-auto p-8 bg-white mt-8 grid gap-2">
      <h2 className="text-[30px] font-semibold mb-6">Hak Warga Transmigran</h2>
      {hakTransmigran != null ? (
        parse(hakTransmigran?.deskripsi as string)
      ) : (
        <div className="skeleton w-full h-96 my-5 rounded-md"></div>
      )}

      <div className="flex justify-end space-x-4 mt-6">
        <button type="button" className="btn btn-outline" onClick={prevStep}>
          Sebelumnnya
        </button>
        <button
          type="submit"
          className="btn bg-blue-900 text-white"
          onClick={nextStep}
        >
          Selanjutnya →
        </button>
      </div>
    </div>
  );
};

export default HakWargaTransmigran;
