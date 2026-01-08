import AddKabupaten from "@/app/(admin)/admin/master-wilayah/kabupaten/components/add";
import ImportKabupaten from "@/app/(admin)/admin/master-wilayah/kabupaten/components/import";
import ListKabupaten from "@/app/(admin)/admin/master-wilayah/kabupaten/components/list";
import { CiFileOn, CiFolderOn } from "react-icons/ci";
import "react-toastify/dist/ReactToastify.css";

interface KabupatenProps {
  page: string;
  limit: string;
}

function Kabupaten({ searchParams }: { searchParams: KabupatenProps }) {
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
              Kabupaten
            </span>
          </li>
        </ul>
      </div>
      <div className="flex justify-between py-5 items-center">
        <p className="font-semibold text-2xl">Kabupaten</p>
        <div className="flex">
          <AddKabupaten />
          <ImportKabupaten />
        </div>
      </div>

      {/* // Main */}
      <div className="overflow-x-auto">
        <ListKabupaten
          searchParams={{
            page: searchParams.page ?? 1,
            limit: searchParams.limit ?? 10,
          }}
        />
      </div>
    </div>
  );
}

export default Kabupaten;
