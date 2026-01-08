"use client";

import { update } from "@/app/(admin)/admin/master-wilayah/provinsi/actions/update";
import { useState } from "react";
import { Button, Input, Modal } from "react-daisyui";
import { CiEdit } from "react-icons/ci";
import { toast } from "react-toastify";

interface UpdateProvinsiProps {
  id: number;
  provinsi: string;
}

const UpdateProvinsi: React.FC<UpdateProvinsiProps> = ({ id, provinsi }) => {
  const [newProvinsi, setNewProvinsi] = useState(provinsi);
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);

    const response = await update(formData, id);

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
      <CiEdit
        size={20}
        className="text-blue-900 mr-2 cursor-pointer"
        onClick={() => setIsOpen(true)}
      />

      {/* Modal */}
      <Modal open={isOpen}>
        <Modal.Body>
          <form onSubmit={handleSubmit}>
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
                value={newProvinsi}
                onChange={(e) => setNewProvinsi(e.target.value)}
                maxLength={30}
              />
              <p className="text-sm text-gray-500">Maksimal 30 Karakter</p>
            </div>

            {/* Modal action buttons */}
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
};

export default UpdateProvinsi;
