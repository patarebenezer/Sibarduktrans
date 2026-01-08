import Link from "next/link";
import { FaArrowRight } from 'react-icons/fa';

const Hero = () => {
  return (
    <>
      <div className="relative pb-20 lg:pb-0 px-5 lg:px-20 pt-32 lg:pt-56 bg-cover min-h-96 lg:min-h-screen bg-no-repeat" style={{ backgroundImage: "url('/images/bg-hero.png')" }}>
        <h1 className="text-white text-3xl lg:text-7xl font-semibold mb-3">
          Transmigrasi Hebat
        </h1>
        <h1 className="text-white text-3xl lg:text-7xl font-semibold">
          Indonesia Kuat
        </h1>
        <p className="text-white pt-5 text-md lg:text-2xl mb-16">- Ditjen PPKTRANS</p>
        <div className="ps-4 lg:ps-10 border-s-4">
          <p className="text-white text-sm lg:text-base w-full sm:w-96 md:w-96 lg:w-96">
            Transmigrasi Hebat, Indonesia Kuat: Membangun Masa Depan Bangsa
            Melalui Pemerataan Penduduk, Pembangunan Berkelanjutan, dan
            Penguatan Ekonomi Daerah
          </p>
          <div className="flex mt-7">
            <Link href="/" className="btn btn-sm bg-slate-300 me-4">
              Tata Cara
            </Link>
            <Link href="/" className="btn btn-success btn-sm text-white">
              Informasi Lokasi <FaArrowRight />
            </Link>
          </div>
        </div>
          <div className="absolute right-0 w-28 lg:w-2/5 h-16 bottom-0 bg-white rounded-tl-full">
            <div className="absolute inset-y-0 left-0 w-16 bg-green-600 transform -skew-x-12"></div>
            <div className="absolute inset-y-0 left-8 w-10 bg-gray-300 transform -skew-x-12"></div>
          </div>
      </div>
    </>
  );
};

export default Hero;
