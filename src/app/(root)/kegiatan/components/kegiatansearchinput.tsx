const KegiatanSearchInput = () => {
 return (
  <div className='w-11/12 mx-auto m-10'>
   <div className='flex gap-2 justify-between'>
    <h1 className='text-3xl font-bold antialiased'>Semua Kegiatan</h1>
    <div className='relative w-full max-w-sm'>
     <input
      type='text'
      placeholder='Cari kegiatan disini'
      className='w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500'
     />
     <div className='absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none'>
      <svg
       xmlns='http://www.w3.org/2000/svg'
       className='h-5 w-5 text-gray-400'
       fill='none'
       viewBox='0 0 24 24'
       stroke='currentColor'
       strokeWidth={2}
      >
       <path
        strokeLinecap='round'
        strokeLinejoin='round'
        d='M21 21l-4.35-4.35m0 0a7.5 7.5 0 111.061-1.061L21 21z'
       />
      </svg>
     </div>
    </div>
   </div>
  </div>
 );
};

export default KegiatanSearchInput;
