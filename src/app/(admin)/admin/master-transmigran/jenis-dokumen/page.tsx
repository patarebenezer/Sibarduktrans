import AddJenisDokumen from "@/app/(admin)/admin/master-transmigran/jenis-dokumen/components/add";
import ImportJenisDokumen from "@/app/(admin)/admin/master-transmigran/jenis-dokumen/components/import";
import ListJenisDokumen from "@/app/(admin)/admin/master-transmigran/jenis-dokumen/components/list";
import { CiFileOn, CiFolderOn } from "react-icons/ci";
import "react-toastify/dist/ReactToastify.css";

interface JenisDokumenProps {
  page: string;
  limit: string;
}

function JenisDokumen({ searchParams }: { searchParams: JenisDokumenProps }) {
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
              Dokumentasi Administrasi
            </span>
          </li>
        </ul>
      </div>
      <div className="flex justify-between py-5 items-center">
        <p className="font-semibold text-2xl">Dokumentasi Administrasi</p>
        <div className="flex">
          <AddJenisDokumen />
          <ImportJenisDokumen />
        </div>
      </div>

      {/* // Main */}
      <div className="overflow-x-auto">
        <ListJenisDokumen
          searchParams={{
            page: searchParams.page ?? 1,
            limit: searchParams.limit ?? 10,
          }}
        />
      </div>
    </div>
  );
}

export default JenisDokumen;
