"use client";

import { deletes } from "@/app/(admin)/admin/master-transmigran/agama/actions/delete";
import { checkPermission } from "@/utils/session";
import { useEffect, useState } from "react";
import { RiDeleteBin5Line } from "react-icons/ri";
import { toast } from "react-toastify";

interface DeleteAgamaProps {
  id: string;
}

const DeleteAgama: React.FC<DeleteAgamaProps> = ({ id }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [permission, setPermission] = useState([]);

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
  }, []);

  // Fungsi untuk menangani penghapusan
  const handleDelete = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const response = await deletes(id);

    if (response.status === 200) {
      toast.success(response.message);
      setIsModalOpen(false);
    } else {
      toast.error(response.message);
    }
  };

  return (
    <div>
      {permission.some(
        (permission: { code: string }) =>
          permission.code === "can_delete_master_data_agama"
      ) && (
        <RiDeleteBin5Line
          size={20}
          className="text-red-900 cursor-pointer"
          onClick={() => setIsModalOpen(true)}
        />
      )}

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
              <h3 className="font-bold text-lg mb-4">
                Apakah Anda yakin ingin menghapus data ini?
              </h3>

              {/* Aksi modal */}
              <div className="modal-action">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn btn-outline"
                >
                  Batalkan
                </button>
                <button
                  type="submit"
                  className="btn bg-red-600 text-white hover:bg-red-700"
                >
                  Hapus
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteAgama;
