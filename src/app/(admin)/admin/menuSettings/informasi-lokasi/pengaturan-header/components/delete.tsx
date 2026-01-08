"use client";

import { deleteHeader } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/pengaturan-header/actions/delete";
import { useState } from "react";
import { RiDeleteBin5Line,RiDeleteBinFill } from "react-icons/ri";
import { toast } from "react-toastify";

interface DeleteProvinsiProps {
  id: string;
}

const DeleteHeader: React.FC<DeleteProvinsiProps> = ({ id }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fungsi untuk menangani penghapusan
  const handleDelete = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const response = await deleteHeader(id);

    if (response.status === 200) {
      setIsModalOpen(false);
      toast.success(response.message);
    } else {
      toast.error(response.message);
    }
  };

  return (
    <div>
      {/* Tombol delete yang membuka modal */}
      <RiDeleteBin5Line
        size={20}
        className="text-red-900 cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      />

      {/* Modal untuk konfirmasi penghapusan */}
      {isModalOpen && (
        <div id="deleteModal" className="modal modal-open">
          <div className="modal-box w-[400px] relative">
            {/* Tombol untuk menutup modal */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="btn btn-sm btn-circle absolute right-2 top-2"
            >
              &times;
            </button>

            {/* Form penghapusan */}
            <form onSubmit={handleDelete}>
              <div className="flex flex-col items-center">
                <p className="py-4 px-5 bg-red-100 rounded-lg">
                  <RiDeleteBinFill className="text-red-500" size={50} />
                </p>
                <h3 className="font-bold mt-4 text-lg">Anda yakin ingin menghapus Data ini?</h3>
                <p className="mt-2 text-center text-sm font-light">Tindakan ini tidak dapat dibatalkan. Data yang dihapus akan hilang secara permanen.</p>
              </div>

              {/* Aksi modal */}
              <div className="modal-action flex justify-center items-center">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn btn-outline"
                >
                  Batalkan
                </button>
                <button
                  type="submit"
                  className="btn bg-red-500 text-white hover:bg-red-400"
                >
                  Iya, Hapus
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteHeader;
