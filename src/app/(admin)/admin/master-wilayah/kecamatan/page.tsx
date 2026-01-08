import AddKecamatan from "@/app/(admin)/admin/master-wilayah/kecamatan/components/add";
import ImportKecamatan from "@/app/(admin)/admin/master-wilayah/kecamatan/components/import";
import ListKecamatan from "@/app/(admin)/admin/master-wilayah/kecamatan/components/list";
import { CiFileOn, CiFolderOn } from "react-icons/ci";
import "react-toastify/dist/ReactToastify.css";

interface KecamatanProps {
  page: string;
  limit: string;
}

function Kecamatan({ searchParams }: { searchParams: KecamatanProps }) {
  return (
    <div>
      {/* // Head */}
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <span className="inline-flex items-center gap-1">
              <CiFolderOn />
              Master Wilayah
            </span>
          </li>
          <li>
            <span className="inline-flex items-center gap-1 text-blue-950 font-semibold">
              <CiFileOn />
              Kecamatan
            </span>
          </li>
        </ul>
      </div>
      <div className="flex justify-between py-5 items-center">
        <p className="font-semibold text-2xl">Kecamatan</p>
        <div className="flex">
          <AddKecamatan />
          <ImportKecamatan />
        </div>
      </div>

      {/* // Main */}
      <div className="overflow-x-auto">
        <ListKecamatan
          searchParams={{
            page: searchParams.page ?? 1,
            limit: searchParams.limit ?? 10,
          }}
        />
      </div>
    </div>
  );
}

export default Kecamatan;
