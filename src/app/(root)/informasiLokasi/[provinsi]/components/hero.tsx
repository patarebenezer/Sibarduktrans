"use client";
import { getLokasiCount } from "@/app/(root)/informasiLokasi/[provinsi]/action/count";
import { getProvinsiById } from "@/app/(root)/informasiLokasi/[provinsi]/action/getprovinsi";
import { useEffect, useState } from "react";
import { IoMdHome } from "react-icons/io";
import { IoLocationSharp } from "react-icons/io5";

interface Props {
  provinsiId: number;
}

export default function Hero({ provinsiId }: Props) {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState<number | null>(null);
  const [provinsiData, setProvinsiData] = useState<{ name: string; fotoPath: string | null } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const provinsi = await getProvinsiById(provinsiId);
        if (provinsi && 'provinsi' in provinsi) {
          setProvinsiData({ name: provinsi.provinsi, fotoPath: provinsi.foto_path });
        }

        const countData = await getLokasiCount(provinsiId);
        if (countData.status === 200 && countData.data) {
          setCount(countData.data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [provinsiId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  const imageUrl = provinsiData?.fotoPath ? `/api/getFile?path=${encodeURIComponent(provinsiData.fotoPath)}` : '';

  return (
    <HeroComponent
      count={count}
      provinsiName={provinsiData?.name.replace(/-/g, " ") || ""}
      backgroundImage={imageUrl}
    />
  );
}

const HeroComponent = ({
  count,
  provinsiName,
  backgroundImage,

}: {
  count: number | null;
  provinsiName: string;
  backgroundImage: string;
}) => {
  return (
    <>
      <div
        className="relative px-5 lg:px-20 pt-32 lg:pt-56 bg-cover min-h-96 lg:min-h-screen bg-no-repeat"
        style={{ backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0)), url(${backgroundImage || '/images/default-image.png'})`,  backgroundSize: 'cover', // Change 'contain' or use 'cover' with adjustments
          backgroundPosition: 'center' }} 
      >
        <div className="ps-4 lg:ps-10">
          <div className="text-xs md:text-sm lg:text-sm text-slate-100">
            <ul className="flex">
              <li>
                <span className="inline-flex items-center text-slate-300 gap-1">
                  <IoMdHome size={20} />
                  Beranda
                </span>
              </li>
              <li className="mx-2">/</li>
              <li>
                <span className="inline-flex items-center text-slate-300 gap-1">
                  Infromasi Lokasi
                </span>
              </li>
              <li className="mx-2">/</li>
              <li>
                <span className="inline-flex items-center font-bold gap-1 text-white">
                  {provinsiName}
                </span>
              </li>
            </ul>
          </div>
          <h1 className="text-white text-3xl lg:text-7xl font-semibold mb-5 pt-5 md:pt-16 lg:pt-16">
            {provinsiName}
          </h1>
          <span className="inline-flex items-center text-white gap-1 text-xl pt-3">
            <IoLocationSharp size={25} className="me-2"/>
            {count ?? 0} Lokasi
          </span>
          <div className="absolute right-0 w-28 lg:w-2/5 h-16 bottom-0 bg-white rounded-tl-full">
            <div className="absolute inset-y-0 left-0 w-16 bg-green-600 transform -skew-x-12"></div>
            <div className="absolute inset-y-0 left-8 w-10 bg-gray-300 transform -skew-x-12"></div>
          </div>
        </div>
      </div>
    </>
  );
};
