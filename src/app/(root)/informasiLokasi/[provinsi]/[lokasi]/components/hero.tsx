"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { IoMdHome } from "react-icons/io";
import { getHeroContentById } from "@/app/(root)/informasiLokasi/[provinsi]/[lokasi]/action/getLokasi";
import { InfoLokasi } from "@/types/pengaturan-menu/info_lokasi";

interface Props {
  lokasiId: number;
}

export default function HeroLokasi({ lokasiId }: Props) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<InfoLokasi | null>(null); // Allow null for loading state

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getHeroContentById(lokasiId);

        if (response && response.status === 200) {
          setData(response.data);
        } else {
          setData(null); 
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [lokasiId]);

  if (loading) {
    return <div>Loading...</div>; // Loading state message
  }

  return <HeroComponent data={data} />;
}

const HeroComponent = ({ data }: { data: InfoLokasi | null }) => {
  return (
    <div>
    <div className="w-full bg-sky-100 px-8 lg:px-20 py-5">
      <div className="text-xs md:text-sm lg:text-sm text-slate-100">
        <ul className="flex text-gray-400">
          <li>
            <span className="inline-flex items-center gap-1">
              <IoMdHome size={20} />
              Beranda
            </span>
          </li>
          <li className="mx-2">/</li>
          <li>
            <span className="inline-flex items-center gap-1">
              Infromasi Lokasi
            </span>
          </li>
          <li className="mx-2">/</li>
          <li>
            <span className="inline-flex items-center gap-1">Jawa Barat</span>
          </li>
          <li className="mx-2">/</li>
          <li>
            <span className="inline-flex items-center gap-1 text-blue-950">
              {data?.nama_lokasi}
            </span>
          </li>
        </ul>
      </div>
    </div>

    <div className="mx-10 lg:mx-20 mt-10 md:mt-20 lg:mt-20 mb-20">
      <div className="sm:flex lg:flex justify-between items-center">
        <div className="mb-3 sm:w-2/5 md:w-2/5 lg:w-2/5">
          <h1 className="text-3xl lg:text-5xl font-semibold mb-5">
            {data?.provinsi}
          </h1>
          <p>
            {data?.deskripsi}
          </p>
        </div>
        <div className='sm:w-1/2 md:w-1/2 lg:w-1/2'>
          <Image
              src={
                data?.fotoProfil
                  ? `/api/getFile?path=${encodeURIComponent(
                      data.fotoProfil
                    )}`
                  : "/images/pexels-ali-tea.jpg"
              }
              alt="Logo"
              quality={100}
              width={500}   
              height={500}  
              className="object-contain h-full w-full rounded-3xl"
          />
        </div>
      </div>
    </div>
  </div>
  );
};
