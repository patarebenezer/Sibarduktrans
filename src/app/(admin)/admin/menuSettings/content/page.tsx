import ContentList from "@/app/(admin)/admin/menuSettings/content/components/contentList";
import Link from "next/link";
import React from "react";
import { CiFolderOn, CiFileOn } from "react-icons/ci";
import { IoMdAddCircleOutline } from "react-icons/io";

function Content() {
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
              Documents
            </span>
          </li>
        </ul>
      </div>
      <div className="flex justify-between py-5 items-center">
        <p className="font-semibold text-2xl">Konten</p>
        <Link href="/admin/menuSettings/content/addContent" className="btn bg-blue-900 text-white hover:bg-blue-800 btn-sm rounded-md font-medium">
          Tambah <IoMdAddCircleOutline />
        </Link>
      </div>

      {/* // Main */}
      <div className="overflow-x-auto">
        <table className="table">
          <thead className="bg-slate-50">
            <tr>
              <th>No</th>
              <th>Judul</th>
              <th>Deskripsi</th>
              <th>Alamat Website</th>
              <th>Tanggal</th>
              <th>Pemgguna</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <ContentList/>
          </tbody>
        </table>
        <div className="mt-4 flex justify-end">
          <div className="join">
            <button className="join-item btn btn-sm">«</button>
            <button className="join-item btn btn-sm">Page 1</button>
            <button className="join-item btn btn-sm">»</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Content;
