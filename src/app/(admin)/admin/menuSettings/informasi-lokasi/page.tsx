import React from "react";
import Link from "next/link";
import { CiFolderOn, CiFileOn } from "react-icons/ci";
import { IoMdAddCircleOutline } from "react-icons/io";
import ListLokasi from "@/app/(admin)/admin/menuSettings/informasi-lokasi/components/list";
import "react-toastify/dist/ReactToastify.css";

interface HeaderProps {
  page: string;
  limit: string;
}

function informasiLokasi({ searchParams }: { searchParams: HeaderProps }) {
  return (
    <div className="ms-2">
      {/* // Head */}
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <span className="inline-flex items-center gap-1">
              <CiFolderOn />
              Pengaturan Menu
            </span>
          </li>
          <li>
            <span className="inline-flex items-center gap-1 text-blue-950 font-semibold">
              <CiFileOn />
              Informasi Lokasi
            </span>
          </li>
        </ul>
      </div>
      <div className="flex justify-between py-5 items-center">
        <p className="font-semibold text-2xl">Informasi Lokasi</p>
        <div className="flex">
          <Link
            href="/admin/menuSettings/informasi-lokasi/pengaturan-header"
            className="me-3 btn btn-outline border-gray-300 text-blue-950 hover:bg-blue-800 hover:border-blue-950 btn-sm rounded-md font-medium"
          >
            Tambah Header
          </Link>
          <Link
            href="/admin/menuSettings/informasi-lokasi/add-lokasi"
            className="btn bg-blue-900 text-white hover:bg-blue-800 btn-sm rounded-md font-medium"
          >
            Tambah<IoMdAddCircleOutline />
          </Link>
        </div>
      </div>

      {/* // Main */}
      <div className="overflow-x-auto">
        <ListLokasi  searchParams={{
            page: searchParams.page ?? 1,
            limit: searchParams.limit ?? 10,
          }}/>
      </div>
    </div>
  );
}

export default informasiLokasi;
