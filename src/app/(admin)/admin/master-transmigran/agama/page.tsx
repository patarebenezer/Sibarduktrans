import AddAgama from "@/app/(admin)/admin/master-transmigran/agama/components/add";
import ImportAgama from "@/app/(admin)/admin/master-transmigran/agama/components/import";
import ListAgama from "@/app/(admin)/admin/master-transmigran/agama/components/list";
import { CiFileOn, CiFolderOn } from "react-icons/ci";
import "react-toastify/dist/ReactToastify.css";

function Agama() {
  return (
    <div>
      {/* // Head */}
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <span className="inline-flex items-center gap-1">
              <CiFolderOn />
              Master Transmigran
            </span>
          </li>
          <li>
            <span className="inline-flex items-center gap-1 text-blue-950 font-semibold">
              <CiFileOn />
              Agama
            </span>
          </li>
        </ul>
      </div>
      <div className="flex justify-between py-5 items-center">
        <p className="font-semibold text-2xl">Agama</p>
        <div className="flex">
          <AddAgama />
          <ImportAgama />
        </div>
      </div>

      {/* // Main */}
      <div className="overflow-x-auto">
        <ListAgama />
      </div>
    </div>
  );
}

export default Agama;
