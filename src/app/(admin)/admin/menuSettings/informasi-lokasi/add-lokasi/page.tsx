"use client";
import Form from "@/app/(admin)/admin/menuSettings/informasi-lokasi/add-lokasi/components/form";
import Link from "next/link";
import { CiFileOn, CiFolderOn } from "react-icons/ci";
import { IoIosArrowRoundBack } from "react-icons/io";

function addLokasi() {
  return (
    <div className="mb-5 ms-2">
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
              Tambah
            </span>
          </li>
        </ul>
      </div>
      <div className="flex items-center mt-4 mb-8">
        <Link rel="stylesheet" href="/admin/menuSettings/informasi-lokasi">
          <IoIosArrowRoundBack
            className="me-3 border-2 rounded-full"
            size={35}
          />
        </Link>
        <p className="text-3xl font-bold"> Tambah Informasi Lokasi</p>
      </div>

      {/* main */}
      <Form />
    </div>
  );
}

export default addLokasi;
