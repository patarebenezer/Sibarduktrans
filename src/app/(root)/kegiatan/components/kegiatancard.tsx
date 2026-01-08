import Image from "next/image";
import Link from "next/link";
import { BiImageAlt, BiSolidVideo } from "react-icons/bi";

const KegiatanCard = () => {
 return (
  <div className='max-w-sm bg-white rounded-lg shadow-md overflow-hidden'>
   {/* Image */}
   <div className='relative h-60 w-full'>
    <Image
     src='/images/bg-hero.png'
     alt='Image description'
     layout='fill'
     objectFit='cover'
    />
   </div>

   {/* Content */}
   <div className='p-4'>
    <h2 className='text-lg font-bold text-gray-800 mb-2 truncate'>
     Sosialisasi Manajemen Resiko
    </h2>
    <div className='text-sm text-gray-500 mb-3 flex gap-2'>
     <div className='flex gap-1 items-center'>
      <BiImageAlt />
      13 foto
     </div>
     <div className='flex gap-1 items-center'>
      <BiSolidVideo />0 video
     </div>
    </div>

    {/* Button */}
    <Link
     href='/kegiatan/1'
     className='inline-block w-full cursor-pointer text-center text-blue-800 border border-blue-800 rounded-md py-2 hover:bg-blue-50 transition'
    >
     Lihat Selengkapnya
    </Link>
   </div>
  </div>
 );
};

export default KegiatanCard;
