import Link from 'next/link'
import React from 'react'
import { PiFilePdfFill } from "react-icons/pi";
import { IoSearchOutline } from "react-icons/io5";
import { IoIosArrowRoundBack, IoIosArrowRoundForward  } from "react-icons/io";


const ListBerkas = () => {
  return (
    <div className="mx-5 lg:mx-20 py-20">
    <div className='flex flex-col md:flex-row lg:flex-row justify-between'>
      <p className='text-3xl font-bold mb-2 lg:mb-0'>Daftar Berkas</p>
      <label className="input input-bordered flex items-center gap-2">
        <input type="text" className="grow" placeholder="Search" />
        <IoSearchOutline className='h-4 w-4 opacity-70'/>
      </label>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 py-10 justify-center">
      <div className="flex-none card bg-white border-2">
        <div className="card-body justify-between p-3 items-center text-center lg:items-start lg:text-left">
          <div className='w-full flex bg-gray-100 items-start justify-center px-10 py-16'>
            <PiFilePdfFill 
            className='text-blue-950'
            size={120}
            />
          </div>
          <div className='pe-4'>
            <h2 className="card-title text-lg line-clamp-2">Petunjuk Teknis Penyiapan Calon Transmigran.pdf</h2>
          </div>
          <span className="inline-flex items-center gap-1 text-slate-400 text-sm mb-2">
            4.0 MB
          </span>
          <div className='w-full'>
            <Link
             href={`/api/getFile?path=${encodeURIComponent("pdfExample/blankPDF.pdf")}`}
              className="btn btn-square btn-outline btn-primary  w-full"
            >
              Lihat Dokumen
            </Link>
          </div>
        </div>
      </div>
      <div className="flex-none card bg-white border-2">
        <div className="card-body justify-between p-3 items-center text-center lg:items-start lg:text-left">
          <div className='w-full flex bg-gray-100 items-start justify-center px-10 py-16'>
            <PiFilePdfFill 
            className='text-blue-950'
            size={120}
            />
          </div>
          <div className='pe-4'>
            <h2 className="card-title text-lg line-clamp-2">Petunjuk Teknis Penyiapan Calon Transmigran.pdf</h2>
          </div>
          <span className="inline-flex items-center gap-1 text-slate-400 text-sm mb-2">
            4.0 MB
          </span>
          <div className='w-full'>
            <Link
             href={`/api/getFile?path=${encodeURIComponent("pdfExample/blankPDF.pdf")}`}
              className="btn btn-square btn-outline btn-primary  w-full"
            >
              Lihat Dokumen
            </Link>
          </div>
        </div>
      </div>
      <div className="flex-none card bg-white border-2">
        <div className="card-body justify-between p-3 items-center text-center lg:items-start lg:text-left">
          <div className='w-full flex bg-gray-100 items-start justify-center px-10 py-16'>
            <PiFilePdfFill 
            className='text-blue-950'
            size={120}
            />
          </div>
          <div className='pe-4'>
            <h2 className="card-title text-lg line-clamp-2">Petunjuk Teknis Penyiapan Calon Transmigran.pdf</h2>
          </div>
          <span className="inline-flex items-center gap-1 text-slate-400 text-sm mb-2">
            4.0 MB
          </span>
          <div className='w-full'>
            <Link
             href={`/api/getFile?path=${encodeURIComponent("pdfExample/blankPDF.pdf")}`}
              className="btn btn-square btn-outline btn-primary  w-full"
            >
              Lihat Dokumen
            </Link>
          </div>
        </div>
      </div>
      <div className="flex-none card bg-white border-2">
        <div className="card-body justify-between p-3 items-center text-center lg:items-start lg:text-left">
          <div className='w-full flex bg-gray-100 items-start justify-center px-10 py-16'>
            <PiFilePdfFill 
            className='text-blue-950'
            size={120}
            />
          </div>
          <div className='pe-4'>
            <h2 className="card-title text-lg line-clamp-2">Petunjuk Teknis Penyiapan Calon Transmigran.pdf</h2>
          </div>
          <span className="inline-flex items-center gap-1 text-slate-400 text-sm mb-2">
            4.0 MB
          </span>
          <div className='w-full'>
            <Link
             href={`/api/getFile?path=${encodeURIComponent("pdfExample/blankPDF.pdf")}`}
              className="btn btn-square btn-outline btn-primary  w-full"
            >
              Lihat Dokumen
            </Link>
          </div>
        </div>
      </div>
      <div className="flex-none card bg-white border-2">
        <div className="card-body justify-between p-3 items-center text-center lg:items-start lg:text-left">
          <div className='w-full flex bg-gray-100 items-start justify-center px-10 py-16'>
            <PiFilePdfFill 
            className='text-blue-950'
            size={120}
            />
          </div>
          <div className='pe-4'>
            <h2 className="card-title text-lg line-clamp-2">Petunjuk Teknis Penyiapan Calon Transmigran.pdf</h2>
          </div>
          <span className="inline-flex items-center gap-1 text-slate-400 text-sm mb-2">
            4.0 MB
          </span>
          <div className='w-full'>
            <Link
             href={`/api/getFile?path=${encodeURIComponent("pdfExample/blankPDF.pdf")}`}
              className="btn btn-square btn-outline btn-primary  w-full"
            >
              Lihat Dokumen
            </Link>
          </div>
        </div>
      </div>
    </div>
    <div className='flex justify-between w-full text-black'>
      <div>
        <button className="btn btn-outline btn-sm lg:btn-md"><IoIosArrowRoundBack size={15}/> Previous</button>
      </div>
      <div className="join">
        <button className="join-item btn btn-sm lg:btn-md">1</button>
        <button className="join-item btn btn-disabled btn-sm lg:btn-md">...</button>
        <button className="join-item btn btn-sm lg:btn-md">99</button>
      </div>
      <div>
        <button className="btn btn-outline btn-sm lg:btn-md">Next <IoIosArrowRoundForward size={15}/></button>
      </div>
    </div>
  </div>
  )
}

export default ListBerkas