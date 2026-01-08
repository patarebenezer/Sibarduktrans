import Link from "next/link";

interface PaginationProps {
 currentPage: number;
 totalPages: number;
}

const KegiatanPagination: React.FC<PaginationProps> = ({
 currentPage,
 totalPages,
}) => {
 return (
  <div className='flex justify-center items-center mt-12 space-x-2 bg-white w-fit mx-auto px-4 py-3 rounded-lg'>
   {currentPage > 1 && (
    <Link
     href={`?page=${currentPage - 1}`}
     className='px-3 py-1 border rounded-md'
    >
     Previous
    </Link>
   )}

   {Array.from({ length: totalPages }).map((_, idx) => (
    <Link
     key={idx + 1}
     href={`?page=${idx + 1}`}
     className={`px-3 py-1 border rounded-md ${
      currentPage === idx + 1 ? "bg-gray-300" : ""
     }`}
    >
     {idx + 1}
    </Link>
   ))}

   {currentPage < totalPages && (
    <Link
     href={`?page=${currentPage + 1}`}
     className='px-3 py-1 border rounded-md'
    >
     Next
    </Link>
   )}
  </div>
 );
};

export default KegiatanPagination;
