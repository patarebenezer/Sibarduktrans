import Image from "next/image";
import Link from "next/link";

const NewsCard = () => {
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
     Sosialisasi Manajemen Resiko pada Direktorat Fasilitasi Penataan
    </h2>
    <p className='text-sm text-gray-500 mb-3'>25 Apr. 2022 - Ahmad Zacky</p>
    <p className='text-sm text-gray-600 mb-4'>
     Leverage agile frameworks to provide a robust synopsis for high level
     overviews. Iterative approaches to corporate.
    </p>

    {/* Button */}
    <Link
     href='/berita/1'
     className='inline-block w-full cursor-pointer text-center text-blue-800 border border-blue-800 rounded-md py-2 hover:bg-blue-50 transition'
    >
     Lihat Selengkapnya
    </Link>
   </div>
  </div>
 );
};

export default NewsCard;
