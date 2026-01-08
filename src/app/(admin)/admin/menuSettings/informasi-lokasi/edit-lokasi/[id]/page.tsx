import React from "react";
import Link from "next/link";
import { CiFolderOn, CiFileOn } from "react-icons/ci";
import { IoIosArrowRoundBack } from "react-icons/io";
import { getLokasiiById } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/action/edit";
import { toast } from "react-toastify";
import FormEditLokasi from "@/app/(admin)/admin/menuSettings/informasi-lokasi/edit-lokasi/components/form";


interface EditContentProps {
  params: {
    id: string;
  };
}

export default async function editLokasi({ params }: EditContentProps) {
  const lokasiId = Number(params.id);

  const lokasi = await getLokasiiById(lokasiId);

  if (!lokasi) {
    return (
      <div className="error-message">
        <p>Info Lokasi not found or failed to load.</p>
      </div>
    );
  }
  if ('status' in lokasi) {
    toast.success(lokasi.message);
    return (
      <div className="error-message">
        <p>{lokasi.message}</p>
      </div>
    );
  }
  return (
    <div>
      <div className="max-w-2xl">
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
                Edit
              </span>
            </li>
          </ul>
        </div>
        <div className="flex items-center mt-4 mb-8">
          <Link rel="stylesheet" href="/admin/menuSettings/content">
            <IoIosArrowRoundBack
              className="me-3 border-2 rounded-full"
              size={35}
            />
          </Link>
          <p className="text-3xl font-bold"> Ubah Header</p>
        </div>

        {/* Form fields */}
        <FormEditLokasi lokasi ={lokasi} />
      </div>
    </div>
  );
}
