import AddKelurahan from "@/app/(admin)/admin/master-wilayah/kelurahan/components/add";
import ImportKelurahan from "@/app/(admin)/admin/master-wilayah/kelurahan/components/import";
import ListKelurahan from "@/app/(admin)/admin/master-wilayah/kelurahan/components/list";
import { CiFileOn, CiFolderOn } from "react-icons/ci";
import "react-toastify/dist/ReactToastify.css";

interface KelurahanProps {
  page: string;
  limit: string;
}

function Kelurahan({ searchParams }: { searchParams: KelurahanProps }) {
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
              Kelurahan
            </span>
          </li>
        </ul>
      </div>
      <div className="flex justify-between py-5 items-center">
        <p className="font-semibold text-2xl">Kelurahan</p>
        <div className="flex">
          <AddKelurahan />
          <ImportKelurahan />
        </div>
      </div>

      {/* // Main */}
      <div className="overflow-x-auto">
        <ListKelurahan
          searchParams={{
            page: searchParams.page ?? 1,
            limit: searchParams.limit ?? 10,
          }}
        />
      </div>
    </div>
  );
}

export default Kelurahan;
