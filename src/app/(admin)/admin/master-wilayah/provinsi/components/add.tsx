"use client";

import { create } from "@/app/(admin)/admin/master-wilayah/provinsi/actions/create";
import { useState } from "react";
import { Button, Input, Modal } from "react-daisyui";
import { IoMdAddCircleOutline } from "react-icons/io";
import { toast } from "react-toastify";

export default function AddProvinsi() {
  const [isOpen, setIsOpen] = useState(false);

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
      {/* Button to trigger the modal */}
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-blue-900 text-white hover:bg-blue-800 btn-sm rounded-md font-medium"
      >
        Tambah <IoMdAddCircleOutline />
      </Button>

      {/* Modal */}
      <Modal open={isOpen}>
        <Modal.Body>
          <form onSubmit={handleSubmit}>
            <div>
              <label className="font-bold text-lg mb-4">
                ID Provinsi <span className="text-red-600">*</span>
              </label>
              {/* Input field */}
              <Input
                type="number"
                name="id"
                placeholder="Masukkan id provinsi"
                className="input input-bordered w-full mb-2"
                required
                maxLength={30}
              />
            </div>
            <div>
              <label className="font-bold text-lg mb-4">
                Nama Provinsi <span className="text-red-600">*</span>
              </label>
              {/* Input field */}
              <Input
                type="text"
                name="provinsi"
                placeholder="Masukkan nama provinsi"
                className="input input-bordered w-full mb-2"
                required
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
