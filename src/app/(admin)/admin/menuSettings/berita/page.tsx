import ListBerita from "@/app/(admin)/admin/menuSettings/berita/components/list";
import Link from "next/link";
import React from "react";
import { CiFolderOn, CiFileOn } from "react-icons/ci";
import { IoMdAddCircleOutline } from "react-icons/io";
import "react-toastify/dist/ReactToastify.css";

interface HeaderProps {
  page: string;
  limit: string;
}


export default function berita({ searchParams }: { searchParams: HeaderProps }) {
  return (
    <div className="ms-2">
      {/* head */}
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
              Berita
            </span>
          </li>
        </ul>
      </div>
      <div className="flex justify-between py-5 items-center">
        <p className="font-semibold text-2xl">Berita</p>
        <Link
          href="/admin/menuSettings/berita/add-berita"
          className="btn bg-blue-900 text-white hover:bg-blue-800 btn-sm rounded-md font-medium"
        >
          Tambah <IoMdAddCircleOutline />
        </Link>
      </div>

      {/* main */}
      <div className="overflow-x-auto">
        <ListBerita  searchParams={{
            page: searchParams.page ?? 1,
            limit: searchParams.limit ?? 10,
          }}/>
      </div>
    </div>
  );
}
