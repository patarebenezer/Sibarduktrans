"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const transparentPaths = ["/", "/informasiLokasi"];
  const nonTransparentPathRegex =
    /^\/informasiLokasi\/[^/]+\/[^/]+|^\/kegiatan\/\d+|^\/berita\/\d+|^\/login|^\/pendaftaran$/;

  const useTransparentNavbar =
    transparentPaths.some((path) => pathname.startsWith(path)) &&
    !nonTransparentPathRegex.test(pathname);

  const isContentActive = pathname.startsWith("/informasiLokasi");
  const isTataCaraActive = pathname.startsWith("/tataCaraBertransmigrasi");
  const isDataTransmigranActive = pathname.startsWith("/dataTransmigran");

  return (
    <div
      className={`navbar z-10 px-4 xl:px-20 py-4 text-white ${
        useTransparentNavbar ? "absolute bg-transparent " : " bg-blue-900 "
      }`}
    >
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="text-black menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link href="/">Beranda</Link>
            </li>
            <li>
              <Link href="/">Data Transmigran</Link>
            </li>
            <li>
              <Link href="/informasiLokasi">Informasi Lokasi</Link>
            </li>
            <li>
              <Link href="/">Tata Cara Bertransmigrasi</Link>
            </li>
            <li>
              <Link
                href="/login"
                className="btn btn-sm bg-slate-300 text-blue-700"
              >
                Masuk
              </Link>
            </li>
          </ul>
        </div>
        <div className="h-12 flex items-center m-0">
          <Image
            src="/logo/logo-sibarduktrans.png"
            alt="Logo"
            quality={100}
            width={100}
            height={100}
            className="object-contain h-full w-auto"
          />
          <p className="ms-3 w-60 sm:w-80 md:w-80 lg:w-80 text-xs md:text-xs lg:text-sm">
            SISTEM INFORMASI PENATAAN PERSEBARAN PENDUDUK DI KAWASAN
            TRANSMIGRASI
          </p>
        </div>
      </div>
      <div className="navbar-end w-full">
        <div className="hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <Link
                href="/"
                className={`${
                  pathname === "/" ? "text-white" : "text-slate-400"
                }`}
              >
                Beranda
              </Link>
            </li>
            <li>
              <Link
                href="/dataTransmigran"
                className={
                  isDataTransmigranActive ? "text-white" : "text-slate-400"
                }
              >
                Data Transmigran
              </Link>
            </li>
            <li>
              <Link
                href="/informasiLokasi"
                className={isContentActive ? "text-white" : "text-slate-400"}
              >
                Informasi Lokasi
              </Link>
            </li>
            <li>
              <Link
                href="/tataCaraBertransmigrasi"
                className={isTataCaraActive ? "text-white" : "text-slate-400"}
              >
                Tata Cara Bertransmigrasi
              </Link>
            </li>
          </ul>
        </div>
        <div className="hidden lg:flex">
          <Link href="/login" className="btn btn-sm bg-slate-300 text-blue-700">
            Masuk
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
