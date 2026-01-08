import React from 'react';
import ListHeader from '@/app/(admin)/admin/menuSettings/informasi-lokasi/pengaturan-header/components/list';
import Link from 'next/link';
import { CiFolderOn, CiFileOn } from "react-icons/ci";
import { IoMdAddCircleOutline } from "react-icons/io";
import "react-toastify/dist/ReactToastify.css";

interface HeaderProps {
  page: string;
  limit: string;
}


function pengaturanHeader({ searchParams }: { searchParams: HeaderProps }) {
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
          <span className="inline-flex items-center gap-1">
            <CiFileOn />
            Informasi Lokasi
          </span>
        </li>
        <li>
          <span className="inline-flex items-center gap-1 text-blue-950 font-semibold">
            <CiFileOn />
            Pengaturan Header
          </span>
        </li>
      </ul>
    </div>
    <div className="flex justify-between py-5 items-center">
      <p className="font-semibold text-2xl">Pengaturan Header</p>
      <div className="flex">
        <Link
          href="/admin/menuSettings/informasi-lokasi/pengaturan-header/add-header"
          className="btn bg-blue-900 text-white hover:bg-blue-800 btn-sm rounded-md font-medium"
        >
          Tambah<IoMdAddCircleOutline />
        </Link>
      </div>
    </div>

    {/* // Main */}
    <div className="overflow-x-auto">
      <ListHeader 
          searchParams={{
            page: searchParams.page ?? 1,
            limit: searchParams.limit ?? 10,
          }}
        />
    </div>
  </div>
  )
}

export default pengaturanHeader