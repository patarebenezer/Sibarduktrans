import ListHakTransmigran from "@/app/(admin)/admin/master-transmigran/hak-transmigran/components/list";
import UpdateHakTransmigran from "@/app/(admin)/admin/master-transmigran/hak-transmigran/components/update";
import { CiFileOn, CiFolderOn } from "react-icons/ci";
import "react-toastify/dist/ReactToastify.css";

function HakTransmigran() {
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
              Pengaturan Hak Transmigran
            </span>
          </li>
        </ul>
      </div>
      <div className="flex justify-between py-5 items-center">
        <p className="font-semibold text-2xl">Pengaturan Hak Transmigran</p>
        <UpdateHakTransmigran />
      </div>

      {/* // Main */}
      <div className="overflow-x-auto">
        <ListHakTransmigran />
      </div>
    </div>
  );
}

export default HakTransmigran;
