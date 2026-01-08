import { getHakTransmigran } from "@/app/(admin)/admin/master-transmigran/hak-transmigran/actions/list";
import { HakTransmigran } from "@/types/master-transmigran/hak_transmigran";
import parse from "html-react-parser";

export default async function ListHakTransmigran() {
  try {
    const hak_transmigran = await getHakTransmigran();

    if (hak_transmigran.status === 200) {
      return (
        <DetailHakTransmigranComponent
          data={
            hak_transmigran.data != undefined ? hak_transmigran.data[0] : null
          }
        />
      );
    } else {
      return (
        <div>
          <div>Failed to fetch data</div>
          <div>Error: {hak_transmigran.message}</div>
        </div>
      );
    }
  } catch (error) {
    return (
      <div>Failed to fetch hak_transmigran: {(error as Error).message}</div>
    );
  }
}

const DetailHakTransmigranComponent = ({
  data,
}: {
  data: HakTransmigran | null;
}) => {
  return (
    <div>
      <p className="text-[18px] font-semibold mb-5">Deskripsi</p>
      <div className="card bg-white w-full border-2 border-slate-400 ml">
        <div className="card-body">{parse(data?.deskripsi as string)}</div>
      </div>
    </div>
  );
};
