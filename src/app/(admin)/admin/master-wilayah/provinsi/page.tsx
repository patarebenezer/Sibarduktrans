import AddProvinsi from "@/app/(admin)/admin/master-wilayah/provinsi/components/add";
import ImportProvinsi from "@/app/(admin)/admin/master-wilayah/provinsi/components/import";
import ListProvinsi from "@/app/(admin)/admin/master-wilayah/provinsi/components/list";
import { CiFileOn, CiFolderOn } from "react-icons/ci";
import "react-toastify/dist/ReactToastify.css";

interface ProvinsiProps {
  page: string;
  limit: string;
}

function Provinsi({ searchParams }: { searchParams: ProvinsiProps }) {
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
              Provinsi
            </span>
          </li>
        </ul>
      </div>
      <div className="flex justify-between py-5 items-center">
        <p className="font-semibold text-2xl">Provinsi</p>
        <div className="flex">
          <AddProvinsi />
          <ImportProvinsi />
        </div>
      </div>

      {/* // Main */}
      <div className="overflow-x-auto">
        <ListProvinsi
          searchParams={{
            page: searchParams.page ?? 1,
            limit: searchParams.limit ?? 10,
          }}
        />
      </div>
    </div>
  );
}

export default Provinsi;
