"use client";
import ImageCarousel from "@/app/(root)/kegiatan/[kegiatanId]/imagecarousel";
import VideoCarousel from "@/app/(root)/kegiatan/[kegiatanId]/videocarousel";
import { useRouter } from "next/navigation";

export default function NewsDetails({
 params,
}: {
 params: { kegiatanId: string };
}) {
 const router = useRouter();
 return (
  <>
   <div className='flex items-center text-gray-400 bg-slate-200 h-20'>
    <div className='w-11/12 flex space-x-2 mx-auto px-8'>
     <svg
      xmlns='http://www.w3.org/2000/svg'
      className='h-5 w-5 text-gray-400'
      viewBox='0 0 20 20'
      fill='currentColor'
     >
      <path d='M10.707 1.293a1 1 0 00-1.414 0l-8 8a1 1 0 001.414 1.414L3 10.414V17a1 1 0 001 1h4a1 1 0 001-1v-3a1 1 0 011-1h2a1 1 0 011 1v3a1 1 0 001 1h4a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-8-8z' />
     </svg>

     <span className='text-gray-400 cursor-pointer'>Beranda</span>
     <span className='text-gray-400'>/</span>
     <span
      className='text-gray-400 cursor-pointer'
      onClick={() => router.back()}
     >
      Kegiatan
     </span>
     <span className='text-gray-400'>/</span>
     <span className='antialiased text-blue-900 capitalize'>
      Sosialisasi Manajemen Resiko
     </span>
    </div>
   </div>
   <div className='py-20 mx-auto'>
    <div className='container mx-auto'>
     <h1 className='text-3xl capitalize mb-8'>
      Sosialisasi Manajemen Resiko
      {params.kegiatanId}
     </h1>
    </div>

    <div className='w-full'>
     <VideoCarousel />
     <ImageCarousel />
    </div>
    <div className='w-8/12 mx-auto my-8'>
     <p>
      Zona Integritas (ZI) adalah predikat yang diberikan kepadainstansi
      pemerintah yang pimpinan dan jajarannya mempunyai komitmen untukmewujudkan
      WBK/WBBM melalui reformasi birokrasi, khususnya dalam hal
      pencegahankorupsi dan peningkatan kualitas pelayanan publik.
     </p>
     <br />
     <p>
      Pembangunan Zona Integritas pada Direktorat Fasilitasi PenataanPersebaran
      Penduduk di Kawasan Transmigrasi dilakukan bersama-sama dandilaksanakan
      secara terbuka dipublikasikan secara luas dengan maksud agar semuapihak
      termasuk masyarakat dapat memantau, mengawal, mengawasi dan berperanserta
      di dalam pembangunan Zona Integritas khususnya dibidang pencegahan
      bidangkorupsi dan peningkatan kualitas pelayanan publik.
     </p>
     <br />
     <p>
      Proses pembangunan Zona Integritas merupakan tindak lanjut yang difokuskan
      pada 6 area :
     </p>
     <br />
     <ul className='list-disc pl-6 space-y-2 text-gray-800'>
      <li>Area I Manajemen perubahan</li>
      <li>Area II Penataan tatalaksana</li>
      <li>Area III Penataan manajemen SDM</li>
      <li>Area IV Penguatan akuntabilitas kinerja</li>
      <li>Area V Penguatan pengawasan</li>
      <li>Area VI Peningkatan kualitas pelayanan publik</li>
     </ul>
    </div>
   </div>
  </>
 );
}
