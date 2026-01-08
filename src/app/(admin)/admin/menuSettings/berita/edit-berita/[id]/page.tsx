import React from "react";
import Link from "next/link";
import { CiFolderOn, CiFileOn } from "react-icons/ci";
import { IoIosArrowRoundBack } from "react-icons/io";
import { toast } from "react-toastify";
import { getBeritaById } from "@/app/(admin)/admin/menuSettings/berita/action/edit";
import FormEditBerita from "@/app/(admin)/admin/menuSettings/berita/edit-berita/components/form";


interface EditContentProps {
  params: {
    id: string;
  };
}

export default async function editBerita({ params }: EditContentProps) {
  const beritaId = Number(params.id);

  const berita = await getBeritaById(beritaId);

  if (!berita) {
    return (
      <div className="error-message">
        <p>Info berita not found or failed to load.</p>
      </div>
    );
  }
  if ('status' in berita) {
    toast.success(berita.message);
    return (
      <div className="error-message">
        <p>{berita.message}</p>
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
                Informasi berita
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
        <FormEditBerita berita ={berita} />
      </div>
    </div>
  );
}
