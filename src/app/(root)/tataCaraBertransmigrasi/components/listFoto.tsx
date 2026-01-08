import Image from "next/image";
import React from "react";
import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

function ListFoto() {
  return (
    <div className="mb-48 mt-20 mx-5 lg:mx-20">
      <div className="w-full flex justify-between">
        <p className="text-3xl font-bold">Foto</p>
        <div className="flex">
          <button className="btn btn-outline me-2 btn-sm">
            <IoIosArrowRoundBack />
          </button>
          <button className="btn btn-outline btn-sm">
            <IoIosArrowRoundForward />
          </button>
        </div>
      </div>
      <div className="snap-x snap-mandatory overflow-x-auto gap-4 pe-4 py-10 flex scrollbar-hide">
        <div className="rounded-lg w-full lg:w-1/4 flex-none scroll-ml-4 snap-start">
          <figure className="h-[500px]">
            <Image
              src="/images/cardVIdeolist.png"
              alt="Deskripsi Logo"
              width={400}
              height={400}
              quality={100}
              className="w-full h-full object-cover rounded-lg"
            />
          </figure>
        </div>
        <div className="rounded-lg w-full lg:w-1/4 flex-none scroll-ml-4 snap-start">
          <figure className="h-[500px]">
            <Image
              src="/images/cardVIdeolist.png"
              alt="Deskripsi Logo"
              width={400}
              height={400}
              quality={100}
              className="w-full h-full object-cover rounded-lg"
            />
          </figure>
        </div>
        <div className="rounded-lg w-full lg:w-1/4 flex-none scroll-ml-4 snap-start">
          <figure className="h-[500px]">
            <Image
              src="/images/cardVIdeolist.png"
              alt="Deskripsi Logo"
              width={400}
              height={400}
              quality={100}
              className="w-full h-full object-cover rounded-lg"
            />
          </figure>
        </div>
        <div className="rounded-lg w-full lg:w-1/4 flex-none scroll-ml-4 snap-start">
          <figure className="h-[500px]">
            <Image
              src="/images/cardVIdeolist.png"
              alt="Deskripsi Logo"
              width={400}
              height={400}
              quality={100}
              className="w-full h-full object-cover rounded-lg"
            />
          </figure>
        </div>
        <div className="rounded-lg w-full lg:w-1/4 flex-none scroll-ml-4 snap-start">
          <figure className="h-[500px]">
            <Image
              src="/images/cardVIdeolist.png"
              alt="Deskripsi Logo"
              width={400}
              height={400}
              quality={100}
              className="w-full h-full object-cover rounded-lg"
            />
          </figure>
        </div>
        <div className="rounded-lg w-full lg:w-1/4 flex-none scroll-ml-4 snap-start">
          <figure className="h-[500px]">
            <Image
              src="/images/cardVIdeolist.png"
              alt="Deskripsi Logo"
              width={400}
              height={400}
              quality={100}
              className="w-full h-full object-cover rounded-lg"
            />
          </figure>
        </div>
      </div>
    </div>
  );
}

export default ListFoto;
