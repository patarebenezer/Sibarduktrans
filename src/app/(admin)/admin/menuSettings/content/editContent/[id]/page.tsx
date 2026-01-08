import Link from "next/link";
import FormEdit from "@/app/(admin)/admin/menuSettings/content/editContent/components/form";
import { getKontenById } from "@/app/(admin)/admin/menuSettings/content/actions/edit";
import { CiFolderOn, CiFileOn } from "react-icons/ci";
import { IoIosArrowRoundBack } from "react-icons/io";
import { toast } from "react-toastify";

interface EditContentProps {
  params: {
    id: string;
  };
}

export default async function EditContent({ params }: EditContentProps) {
  const kontenId = Number(params.id);

  const konten = await getKontenById(kontenId);
  
  if (!konten) {
    return (
      <div className="error-message">
        <p>Konten not found or failed to load.</p>
      </div>
    );
  }
  if ('status' in konten) {
    toast.success(konten.message);
    return (
      <div className="error-message">
        <p>{konten.message}</p>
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
                  Konten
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
            <p className="text-3xl font-bold"> Ubah Konten</p>
          </div>

          {/* Form fields */}
          <FormEdit konten={konten}/>
        </div>
    </div>
  );
}