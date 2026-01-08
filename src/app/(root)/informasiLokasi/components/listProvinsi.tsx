import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { IoLocationSharp } from "react-icons/io5";
import { MdOutlinePhotoSizeSelectActual } from "react-icons/md";
import { FaVideo } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { getProvinsiLokasi } from '@/app/(root)/informasiLokasi/action/list';
import { Provinsi } from '@/types/wilayah/provinsi';
import PaginationOne from '@/components/PaginationOne';
import { getProvinsiCount } from '@/app/(root)/informasiLokasi/action/count';
import "react-toastify/dist/ReactToastify.css";

export default async function ListProvinsi({
  searchParams,
}: {
  searchParams: { page?: string; limit?: string };
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 12;

  try {
    const response = await getProvinsiLokasi(page, limit);
    const count = await getProvinsiCount();

    if (response.status == 200 && response.data){
        const totalPages = Math.ceil((count.data || 0) / limit);
        return listLokasiInformasiComponent(
        response.data as Provinsi[],
        page,
        totalPages,
      );
    }
  } catch (error) {
    return <div>Failed to fetch provinsi: {(error as Error).message}</div>;
  }
}


const listLokasiInformasiComponent = (
  provinsiList: Provinsi[],
  currentPage: number,
  totalPages: number,
) => {
  return (
    <div className="mx-5 lg:mx-20 py-20">
      <div className='flex flex-col md:flex-row lg:flex-row justify-between'>
        <p className='text-3xl font-bold mb-2 lg:mb-0'>Daftar Provinsi</p>
        <label className="input input-bordered flex items-center gap-2">
          <input type="text" className="grow" placeholder="Search" />
          <IoSearchOutline className='h-4 w-4 opacity-70'/>
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 py-10 justify-center">
        {provinsiList.map((data) => (
          <div key={data.id} className="flex-none card bg-white shadow-md border-2">
            <div className="card-body justify-between items-center text-center lg:items-start lg:text-left">
              <div className='w-full flex bg-gray-100 items-start justify-center px-12'>
                <Image
                  src={data.ikon_path ? `/api/getFile?path=${encodeURIComponent(data.ikon_path)}` : '/images/default-image.png'}
                  alt="Logo"
                  quality={100}
                  width={200}   
                  height={200}  
                  className="object-contain h-full w-auto py-2"
                />
              </div>
              <h2 className="card-title">{data.provinsi}</h2>
              <div className='flex'>
                <ul className="flex gap-2">
                  <li>
                    <span className="inline-flex items-center text-slate-400 gap-1 text-sm">
                      <IoLocationSharp size={12}/>
                      <span>
                       {data.locationCount} Lokasi
                      </span>
                    </span>
                  </li>
                  <li>
                    <span className="inline-flex items-center gap-1 text-slate-400 text-sm">
                      <MdOutlinePhotoSizeSelectActual size={12}/>
                      {data.fotoCount} Foto
                    </span>
                  </li>
                  <li>
                    <span className="inline-flex items-center gap-1 text-slate-400 text-sm">
                      <FaVideo size={12}/>
                      {data.videoCount} Video
                    </span>
                  </li>
                </ul>
              </div>
              <div className='w-full'>
                <Link
                  href={`/informasiLokasi/${data.id}`}
                  className="btn btn-square btn-sm btn-outline btn-primary w-full"
                >
                  Lihat Selengkapnya
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <PaginationOne currentPage={currentPage} totalPages={totalPages} />
    </div>
  );
};