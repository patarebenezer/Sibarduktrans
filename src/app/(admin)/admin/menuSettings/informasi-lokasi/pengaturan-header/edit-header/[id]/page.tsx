import { getProvinsiById } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/pengaturan-header/actions/edit";
import FormEditHeader from "@/app/(admin)/admin/menuSettings/informasi-lokasi/pengaturan-header/edit-header/components/form";
import Link from "next/link";
import { CiFolderOn, CiFileOn } from "react-icons/ci";
import { IoIosArrowRoundBack } from "react-icons/io";
import { toast } from "react-toastify";

interface EditContentProps {
  params: {
    id: string;
  };
}

export default async function EditContent({ params }: EditContentProps) {
  const provinsiId = Number(params.id);

  const provinsi = await getProvinsiById(provinsiId);
  
  if (!provinsi) {
    return (
      <div className="error-message">
        <p>provinsi not found or failed to load.</p>
      </div>
    );
  }
  if ('status' in provinsi) {
    toast.success(provinsi.message);
    return (
      <div className="error-message">
        <p>{provinsi.message}</p>
      </div>
    );
  }

  return (
    <div>
    <div className="max-w-2xl">
      {/* // Head */}
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <span className="inline-flex items-center gap-1">
              <CiFolderOn />
              Pengaturan Menu
            </span>
          </li>
          <li>
            <span className="inline-flex items-center gap-1">
              <CiFileOn />
              Informasi Lokasi
            </span>
          </li>
          <li>
            <span className="inline-flex items-center gap-1">
              <CiFileOn />
              Pengaturan Header
            </span>
          </li>
          <li>
            <span className="inline-flex items-center gap-1 text-blue-950 font-semibold">
              <CiFileOn />
              Edit
            </span>
          </li>
        </ul>
      </div>
      <div className="flex items-center mt-4 mb-8">
        <Link rel="stylesheet" href="/admin/menuSettings/content">
          <IoIosArrowRoundBack className="me-3 border-2 rounded-full" size={35} />
        </Link>
        <p className="text-3xl font-bold"> Ubah Header</p>
      </div>

      {/* Form fields */}
      <FormEditHeader provinsi={provinsi}/>
    </div>
</div>
  );
}