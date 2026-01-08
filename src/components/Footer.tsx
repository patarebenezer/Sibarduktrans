import Image from "next/image";
import Link from "next/link";
import { IoCallOutline } from "react-icons/io5";
import { TfiEmail } from "react-icons/tfi";
import { FaTwitter, FaYoutube } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-100 mx-auto bottom-0 px-8 sm:px-16 md:px-20 lg:px-20 pt-20 pb-5 sm:pb-8 lg:pb-10">
      <div className="flex justify-between mb-2">
        <div className="flex flex-col">
          <Image
            className="mb-3"
            src="/logo/logo-kemendesa.png"
            alt="Deskripsi Logo"
            width={50}
            height={50}
          />
        </div>
        <div>
          <Link href="/" className="text-sm font-semibold text-blue-600">
            FOLLOW US
          </Link>
          <div className="flex justify-between mt-4">
            <FaTwitter />
            <RiInstagramFill />
            <FaYoutube />
          </div>
        </div>
      </div>
      <div className="mb-6">
        <b>
          kementerian desa, pembangunan daerah tertinggal,
          <br />
          dan transmigrasi republik indonesia
        </b>
        <p className="font-light text-sm my-3">
          Jl. TMP. Kalibata no.17, Rawajati, Kec. Pancoran
        </p>
        <div className="flex flex-col lg:flex-row">
          <p className="font-light text-sm me-5 flex items-center mb-2 lg:mb-0">
            <IoCallOutline className="me-2" /> (021) 7994372
          </p>
          <p className="font-light text-sm flex items-center">
            <TfiEmail className="me-2" /> support@kemendesa.co.id
          </p>
        </div>
      </div>
      <hr className="border-slate-500" />
      <p className="mt-8 text-slate-500 text-sm lg:text-base font-medium">
        2024 © Kementerian Desa, Pembangunan Daerah Tertinggal dan Transmigrasi
        Republik Indonesia
      </p>
    </footer>
  );
};

export default Footer;
