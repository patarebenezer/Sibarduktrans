// ListFotoCarousel.tsx (Client Component)

"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Files } from "@/types/files";
import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

interface CarouselProps {
  fotoList: Files[];
}

const ListFotoCarousel: React.FC<CarouselProps> = ({ fotoList }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="my-48 mx-5 lg:mx-20">
      <div className="w-full flex justify-between">
        <p className="text-3xl font-bold">Foto Lokasi</p>
        <div className="flex">
          <button className="btn btn-outline me-2 btn-sm"  onClick={() => scroll('left')}>
            <IoIosArrowRoundBack />
          </button>
          <button className="btn btn-outline btn-sm"  onClick={() => scroll('right')}>
            <IoIosArrowRoundForward />
          </button>
        </div>
      </div>
      <div ref={scrollContainerRef} className="snap-x snap-mandatory overflow-x-auto gap-4 pe-4 py-10 flex scrollbar-hide">
        {fotoList.map((data) => (
          <div
            key={data.id}
            className="rounded-lg w-full lg:w-1/4 flex-none scroll-ml-4 snap-start"
          >
            <figure className="h-[500px]">
              <Image
                src={
                  data.path
                    ? `/api/getFile?path=${encodeURIComponent(data.path)}`
                    : "/images/default-image.png"
                }
                alt="Deskripsi Logo"
                width={400}
                height={400}
                quality={100}
                className="w-full h-full object-cover rounded-lg"
              />
            </figure>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListFotoCarousel;
