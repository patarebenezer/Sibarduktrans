import { checkPermission } from "@/utils/session";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CiFileOn } from "react-icons/ci";
import { GoDatabase } from "react-icons/go";
import { IoSettingsOutline } from "react-icons/io5";
import { LiaMapSolid } from "react-icons/lia";
import { PiChartPieSliceDuotone } from "react-icons/pi";

function Sidebar({ isSidebarOpen }: { isSidebarOpen: boolean }) {
 const pathname = usePathname();

 const isActive = (path: string) => pathname === path;
 const [permission, setPermission] = useState([]);
 const isMenuSettingsActive = pathname.startsWith("/admin/menuSettings");
 const isMasterTransmigranActive = pathname.startsWith(
  "/admin/master-transmigran"
 );
 const isMasterWilayahActive = pathname.startsWith("/admin/master-wilayah");

 const isInformasiLokasiActive = pathname.startsWith(
  "/admin/menuSettings/informasi-lokasi"
 );

  const isInBeritaActive = pathname.startsWith(
    "/admin/menuSettings/berita"
  );

  useEffect(() => {
    const check = async () => {
      try {
        const permission = await checkPermission();
        setPermission(permission);
      } catch (error) {
        console.error(error);
      }
    };

  check();
 }, [pathname]);

 return (
  <div
   className={`h-full bg-blue-950 transition-all duration-300 ease-in-out  overflow-x-hidden ${
    isSidebarOpen ? "w-64" : "w-0 overflow-hidden"
   }`}
  >
   <div className='h-16 bg-blue-900 items-center flex p-2 py-3 text-white'>
    <Image
     src='/logo/logo-sibarduktrans.png'
     alt='Logo'
     quality={100}
     width={100}
     height={100}
     className='object-contain h-full'
    />
    <p className='font-semibold text-[8px] ms-2'>
     SISTEM INFORMASI PENATAAN PERSEBARAN PENDUDUK DI KAWASAN TRANSMIGRASI
    </p>
   </div>
   <IoSettingsOutline />
   <nav className='gap-1 font-normal text-slate-400'>
    <ul className='menu menu-sm rounded-lg w-full max-w-xs p-0 gap-2'>
     <li
      className={`rounded-none py-2 hover:bg-blue-900 hover:border-s-4 ${
       isActive("/admin") ? "bg-blue-900 border-s-4 text-white" : ""
      }`}
     >
      <Link href='/admin' style={{ textDecoration: "none", color: "inherit" }}>
       <PiChartPieSliceDuotone className='text-lg ms-1' />
       Dashboard
      </Link>
     </li>
     <li>
      <details open={isMenuSettingsActive}>
       <summary className='rounded-none py-2 hover:bg-blue-900 hover:border-s-4 hover:text-white'>
        <IoSettingsOutline className='text-lg ms-1' />
        Pengaturan Menu
       </summary>
       <ul className="mt-1">
        <li
          className={`rounded-md hover:bg-blue-900 ps-2 me-2 hover:text-white ${
            isActive("/admin/menuSettings/content")
              ? "text-white bg-blue-900"
              : ""
          }`}
        >
          <Link
            href="/admin/menuSettings/content"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            Konten
          </Link>
        </li>
        <li
          className={`rounded-md hover:bg-blue-900 ps-2 me-2 hover:text-white ${
            isInformasiLokasiActive ? "text-white bg-blue-900" : ""
          }`}
        >
          <Link
            href="/admin/menuSettings/informasi-lokasi"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            Informasi Lokasi
          </Link>
        </li>
        <li
          className={`rounded-md hover:bg-blue-900 ps-2 me-2 hover:text-white ${
            isInBeritaActive ? "text-white bg-blue-900" : ""
          }`}
        >
          <Link
            href="/admin/menuSettings/berita"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            Berita
          </Link>
        </li>
      </ul>
      </details>
     </li>
     <li>
      <details open={isMasterWilayahActive}>
       <summary className='rounded-none py-2 hover:bg-blue-900 hover:border-s-4 hover:text-white'>
        <GoDatabase className='text-lg ms-1' />
        Master Wilayah
       </summary>
       <ul className='mt-1'>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-wilayah/provinsi")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-wilayah/provinsi'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Provinsi
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-wilayah/kabupaten")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-wilayah/kabupaten'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Kabupaten
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-wilayah/kecamatan")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-wilayah/kecamatan'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Kecamatan
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-wilayah/kelurahan")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-wilayah/kelurahan'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Kelurahan
         </Link>
        </li>
       </ul>
      </details>
     </li>
     <li>
      <details open={isMasterTransmigranActive}>
       <summary className='rounded-none py-2 hover:bg-blue-900 hover:border-s-4 hover:text-white'>
        <GoDatabase className='text-lg ms-1' />
        Master Transmigran
       </summary>
       <ul className='mt-1'>
        {permission.some(
         (permission: { code: string }) =>
          permission.code === "can_list_master_data_agama"
        ) && (
         <li
          className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
           isActive("/admin/master-transmigran/agama")
            ? "text-white bg-blue-900"
            : ""
          }`}
         >
          <Link
           href='/admin/master-transmigran/agama'
           style={{ textDecoration: "none", color: "inherit" }}
          >
           <CiFileOn />
           Agama
          </Link>
         </li>
        )}
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-transmigran/status-keluarga")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-transmigran/status-keluarga'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Data Status Keluarga
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-transmigran/pola-usaha")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-transmigran/pola-usaha'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Data Pola Usaha
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-transmigran/kepemilikan-rumah")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-transmigran/kepemilikan-rumah'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Data Kepemilikan Rumah
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-transmigran/kepemilikan-lahan")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-transmigran/kepemilikan-lahan'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Data Kepemilikan Lahan
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-transmigran/sektor-pekerjaan")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-transmigran/sektor-pekerjaan'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Data Sektor Pekerjaan
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-transmigran/tingkat-pendapatan")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-transmigran/tingkat-pendapatan'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Data Tingkat Pendapatan
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-transmigran/jenis-transmigrasi")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-transmigran/jenis-transmigrasi'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <LiaMapSolid />
          Data Jenis Transmigrasi
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-transmigran/jenis-dokumen")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-transmigran/jenis-dokumen'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <CiFileOn />
          Dokumentasi Administrasi
         </Link>
        </li>
        <li
         className={`rounded-md hover:bg-blue-900 me-2 hover:text-white ${
          isActive("/admin/master-transmigran/hak-transmigran")
           ? "text-white bg-blue-900"
           : ""
         }`}
        >
         <Link
          href='/admin/master-transmigran/hak-transmigran'
          style={{ textDecoration: "none", color: "inherit" }}
         >
          <CiFileOn />
          Pengaturan Hak Transmigran
         </Link>
        </li>
       </ul>
      </details>
     </li>
    </ul>
   </nav>
  </div>
 );
}

export default Sidebar;
