import { getLokasiCount } from "@/app/(root)/informasiLokasi/[provinsi]/action/count";
import { getListLokasi } from "@/app/(root)/informasiLokasi/[provinsi]/action/list";
import PaginationOne from "@/components/PaginationOne";
import { InfoLokasi } from "@/types/pengaturan-menu/info_lokasi";
import Image from "next/image";
import Link from "next/link";
import { FaVideo } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { MdOutlinePhotoSizeSelectActual } from "react-icons/md";

interface ListLokasiProps {
  provinsiId: number;
  searchParams: { page?: string; limit?: string };
}

export default async function ListLokasi({
  provinsiId,
  searchParams,
}: ListLokasiProps) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 12;

  const id = provinsiId;

  try {
    const response = await getListLokasi(id, page, limit);
    const count = await getLokasiCount(id);

    if (response.status == 200 && response.data) {
      const totalPages = Math.ceil((count.data || 0) / limit);
      return listLokasiComponent(
        response.data as InfoLokasi[],
        page,
        totalPages
      );
    }
  } catch (error) {
    return <div>Failed to fetch provinsi: {(error as Error).message}</div>;
  }
}

const listLokasiComponent = (
  lokasiList: InfoLokasi[],
  currentPage: number,
  totalPages: number
) => {
  return (
    <div className="mx-5 lg:mx-20 py-20">
      <div className="flex flex-col md:flex-row lg:flex-row justify-between">
        <p className="text-3xl font-bold mb-2 lg:mb-0">Daftar Lokasi</p>
        <label className="input input-bordered flex items-center gap-2">
          <input type="text" className="grow" placeholder="Search" />
          <IoSearchOutline className="h-4 w-4 opacity-70" />
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 py-10 justify-center">
        {lokasiList.map((data) => (
          <div key={data.id} className="flex-none card bg-white border-2">
            <div className="card-body justify-between p-3 items-center text-center lg:items-start lg:text-left">
              <div className="w-full flex items-start justify-center">
                <Image
                  src={
                    data.fotoProfil
                      ? `/api/getFile?path=${encodeURIComponent(
                          data.fotoProfil
                        )}`
                      : "/images/default-image.png"
                  }
                  alt="Logo"
                  quality={100}
                  width={400}
                  height={400}
                  className="object-contain h-full w-full  rounded-md"
                />
              </div>
              <h2 className="card-title">{data.nama_lokasi}</h2>
              <div className="flex ">
                <ul className="flex gap-2">
                  <li>
                    <span className="inline-flex items-center gap-1 text-slate-400 text-sm">
                      <MdOutlinePhotoSizeSelectActual size={10} />
                      {data.fotoCount} Foto
                    </span>
                  </li>
                  <li>
                    <span className="inline-flex items-center gap-1 text-slate-400 text-sm">
                      <FaVideo size={10} />
                      {data.videoCount} Video
                    </span>
                  </li>
                </ul>
              </div>
              <div className=" w-full">
                <Link
                  href={`/informasiLokasi/${data.provinsi_id}/${data.id}`}
                  className="btn btn-square btn-sm btn-outline btn-primary  w-full"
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
