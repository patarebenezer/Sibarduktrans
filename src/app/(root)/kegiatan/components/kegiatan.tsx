import KegiatanCard from "@/app/(root)/kegiatan/components/kegiatancard";
import KegiatanPagination from "@/app/(root)/kegiatan/components/kegiatanpagination";
import KegiatanSearchInput from "@/app/(root)/kegiatan/components/kegiatansearchinput";

const Kegiatan = () => {
 const currentPath = "kegiatan";
 const currentPage = 1;
 const totalPages = 10;

 return (
  <>
   <div
    className='relative pb-20 lg:pb-0 px-5 lg:px-20 pt-32 lg:pt-40 bg-cover min-h-96 lg:min-h-[70vh] bg-no-repeat'
    style={{ backgroundImage: "url('/images/bg-hero.png')" }}
   >
    <div className='flex items-center space-x-2 text-gray-400 pb-10'>
     <svg
      xmlns='http://www.w3.org/2000/svg'
      className='h-5 w-5 text-gray-400'
      viewBox='0 0 20 20'
      fill='currentColor'
     >
      <path d='M10.707 1.293a1 1 0 00-1.414 0l-8 8a1 1 0 001.414 1.414L3 10.414V17a1 1 0 001 1h4a1 1 0 001-1v-3a1 1 0 011-1h2a1 1 0 011 1v3a1 1 0 001 1h4a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-8-8z' />
     </svg>

     <span className='text-gray-400'>Beranda</span>
     <span className='text-gray-400'>/</span>
     <span className='font-semibold antialiased text-white capitalize'>
      {currentPath}
     </span>
    </div>

    <h1 className='text-white text-3xl lg:text-7xl font-semibold antialiased mb-3'>
     Daftar
    </h1>
    <h1 className='text-white text-3xl lg:text-7xl font-semibold antialiased'>
     Kegiatan
    </h1>

    <div className='absolute right-0 w-28 lg:w-2/5 h-20 bottom-0 bg-slate-100 rounded-tl-full'>
     <div className='absolute inset-y-0 left-0 w-16 bg-green-700 transform -skew-x-12'></div>
     <div className='absolute inset-y-0 left-8 w-9 bg-slate-300 transform -skew-x-12'></div>
    </div>
   </div>

   <KegiatanSearchInput />
   <div className='w-11/12 flex flex-wrap gap-5 mx-auto'>
    <KegiatanCard />
    <KegiatanCard />
    <KegiatanCard />
    <KegiatanCard />
    <KegiatanCard />
   </div>
   <KegiatanPagination currentPage={currentPage} totalPages={totalPages} />
  </>
 );
};

export default Kegiatan;
