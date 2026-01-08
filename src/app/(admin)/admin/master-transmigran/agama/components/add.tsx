"use client";

import { create } from "@/app/(admin)/admin/master-transmigran/agama/actions/create";
import { checkPermission } from "@/utils/session";
import { useEffect, useState } from "react";
import { Button, Input, Modal } from "react-daisyui";
import { IoMdAddCircleOutline } from "react-icons/io";
import { toast } from "react-toastify";

export default function AddAgama() {
  const [isOpen, setIsOpen] = useState(false);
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

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);

    const response = await create(formData);

    if (response.status == 200) {
      toast.success(response.message);
      setIsOpen(false); // Close the modal
    } else {
      toast.error(response.message);
    }
  };

  return (
    <div>
      {permission.some(
        (permission: { code: string }) =>
          permission.code === "can_create_master_data_agama"
      ) && (
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-blue-900 text-white hover:bg-blue-800 btn-sm rounded-md font-medium"
        >
          Tambah <IoMdAddCircleOutline />
        </Button>
      )}

      {/* Modal */}
      <Modal open={isOpen}>
        <Modal.Body>
          <form onSubmit={handleSubmit}>
            <div>
              <label className="font-bold text-lg mb-4">
                Nama <span className="text-red-600">*</span>
              </label>
              {/* Input field */}
              <Input
                type="text"
                name="nama"
                placeholder="Masukkan nama agama"
                className="input input-bordered w-full mb-2"
                maxLength={30}
              />
              <p className="text-sm text-gray-500">Maksimal 30 Karakter</p>
            </div>

            <div className="modal-action">
              <Button
                type="button"
                onClick={() => setIsOpen(false)}
                className="btn-outline"
              >
                Batalkan
              </Button>
              <Button type="submit" className="bg-blue-900 text-white">
                Simpan <span className="ml-2">&rarr;</span>
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
