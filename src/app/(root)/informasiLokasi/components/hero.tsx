import { IoMdHome } from "react-icons/io";

const Hero = () => {
  return (
    <>
      <div className="relative pb-20 lg:pb-0 px-5 lg:px-20 pt-32 lg:pt-56 bg-cover min-h-96 lg:min-h-screen bg-no-repeat" style={{ backgroundImage: "url('/images/Bg-MaininformasiLokasi.png')" }}>
        <div className="ps-4 lg:ps-10">
          <div className="text-xs md:text-sm lg:text-sm text-slate-100">
            <ul className="flex">
              <li>
                <span className="inline-flex items-center text-slate-300 gap-1">
                  <IoMdHome size={20}/>
                  Beranda
                </span>
              </li>
              <li className="mx-2">
                /
              </li>
              <li>
                <span className="inline-flex items-center gap-1 text-white">
                  Informasi Lokasi
                </span>
              </li>
            </ul>
          </div>
          <h1 className="text-white text-3xl lg:text-7xl font-semibold mb-3 pt-5 md:pt-16 lg:pt-20">
            Lokasi Tujuan
          </h1>
          <h1 className="text-white text-3xl lg:text-7xl font-semibold">
            Transmigrasi
          </h1>
          <div className="absolute right-0 w-28 lg:w-2/5 h-16 bottom-0 bg-white rounded-tl-full">
            <div className="absolute inset-y-0 left-0 w-16 bg-green-600 transform -skew-x-12"></div>
            <div className="absolute inset-y-0 left-8 w-10 bg-gray-300 transform -skew-x-12"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
