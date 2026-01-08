import Image from 'next/image';
import { FaArrowRight } from 'react-icons/fa';
import { apiClient } from "@/lib/apiClient";
import { Konten, TABLE_KONTEN } from "@/types/konten"
import Link from 'next/link';

async function getKontens() {
  const response = await apiClient.get<Konten[]>(TABLE_KONTEN);
  return response.data;
}

export default async function ListContent() {
  try {
    const Kontens = await getKontens();
    return listKontenComponent(Kontens.length > 0 ? Kontens : []);
  } catch {
    return listKontenComponent([]);
  }
}


const listKontenComponent = (kontens: Konten[]) => {
  return (
    <div className="my-16 mx-3 lg:mx-20">
      <div className="snap-x snap-mandatory overflow-x-auto gap-4 px-4 py-10 flex scrollbar-hide">
        <div className="card w-full sm:w-96 lg:w-5/12 flex-none bg-base-100 shadow-md scroll-ml-6 snap-start border-2 p-4">
            <figure className="w-full lg:h-80 overflow-hidden">
              <Image
                src="/images/bg-hero.png"
                alt="Deskripsi Logo"
                width={400} 
                height={400} 
                className="rounded-md w-full h-full object-cover"
              />
            </figure>
            <div className="card-body py-6 ps-1">
              <h2 className="mt-2 mb-1 font-semibold text-2xl">Pendaftaran</h2>
              <p className="font-light text-base mb-3 text-slate-500">Pendaftaran Transmigran Baru</p>
              <div className="card-actions justify-start">
                <Link href="/"  target="_blank" 
                  rel="noopener noreferrer" className="font-medium text-base text-blue-700 flex items-center">
                  Selanjutnya <span className='ms-2'><FaArrowRight/></span>
                </Link>
              </div>
            </div>
          </div>
         
        {/* Dynamic Cards from kontens */}
          {kontens.map((data, index) => (
            <div key={data.id || index} className="card w-full sm:w-96 lg:w-5/12 flex-none bg-base-100 shadow-md scroll-ml-6 snap-start border-2 p-4">
              <figure className="w-full lg:h-80 overflow-hidden">
                <Image
                   src={data.foto_path ? `/api/getFile?path=${encodeURIComponent(data.foto_path)}` : '/images/default-image.png'}
                  alt="Deskripsi Logo"
                  width={400} 
                  height={400} 
                  className="rounded-md w-full h-full object-cover"
                />
              </figure>
              <div className="card-body py-6 ps-1">
                <h2 className="mt-2 mb-1 font-semibold text-2xl">{data.judul}</h2>
                <p className="font-light text-base mb-3 text-slate-500">{data.deskripsi}</p>
                <div className="card-actions justify-start">
                  <Link href={data.alamat_url}  target="_blank" 
                    rel="noopener noreferrer" className="font-medium text-base text-blue-700 flex items-center">
                    Selanjutnya <span className='ms-2'><FaArrowRight/></span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}