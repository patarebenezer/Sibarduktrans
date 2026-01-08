"use client";

import { getListProvinsiAll } from "@/app/(admin)/admin/master-wilayah/kabupaten/actions/list-provinsi";
import { create } from "@/app/(admin)/admin/master-wilayah/kecamatan/actions/create";
import { getListKabupatenByProv } from "@/app/(admin)/admin/master-wilayah/kecamatan/actions/list-kabupaten";
import { Kabupaten } from "@/types/wilayah/kabupaten";
import { Provinsi } from "@/types/wilayah/provinsi";
import { useEffect, useState } from "react";
import { Button, Input, Modal } from "react-daisyui";
import { IoMdAddCircleOutline } from "react-icons/io";
import Select from "react-select";
import { toast } from "react-toastify";

export default function AddKecamatan() {
  const [provinsi, setProvinsi] = useState<{ value: string; label: string }[]>(
    []
  );
  const [kabupaten, setKabupaten] = useState<
    { value: string; label: string }[]
  >([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchProvinsi = async () => {
      const response = await getListProvinsiAll();
      if (response.status == 200) {
        const data = response.data as Provinsi[];

        setProvinsi(
          data.map((item) => ({
            value: item.id.toString(),
            label: item.provinsi,
          }))
        );
      }
    };

    if (provinsi.length === 0) {
      fetchProvinsi();
    }
  });

  const fetchKabupaten = async (provinsi_id: string) => {
    const response = await getListKabupatenByProv(provinsi_id);
    if (response.status == 200) {
      const data = response.data as Kabupaten[];

      setKabupaten(
        data.map((item) => ({
          value: item.id.toString(),
          label: item.kabupaten,
        }))
      );
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);

    const response = await create(formData);

    if (response.status == 200) {
      toast.success(response.message);
      setIsOpen(false);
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
                Provinsi <span className="text-red-600">*</span>
              </label>
              {/* Input field */}
              <Select
                className="w-full mb-2"
                name="provinsi_id"
                onChange={(e) => fetchKabupaten(e?.value as string)}
                placeholder="Pilih provinsi..."
                options={provinsi}
              />
            </div>
            <div>
              <label className="font-bold text-lg mb-4">
                Kabupaten <span className="text-red-600">*</span>
              </label>
              {/* Input field */}
              <Select
                className="w-full mb-2"
                name="kabupaten_id"
                placeholder={
                  kabupaten.length == 0
                    ? "Pilih provinsi dahulu..."
                    : "Pilih kabupaten..."
                }
                options={kabupaten}
              />
            </div>
            <div>
              <label className="font-bold text-lg mb-4">
                ID Kecamatan <span className="text-red-600">*</span>
              </label>
              {/* Input field */}
              <Input
                type="number"
                name="id"
                placeholder="Masukkan id kecamatan"
                className="input input-bordered w-full mb-2"
                required
                maxLength={30}
              />
            </div>
            <div>
              <label className="font-bold text-lg mb-4">
                Nama Kecamatan <span className="text-red-600">*</span>
              </label>
              {/* Input field */}
              <Input
                type="text"
                name="kecamatan"
                placeholder="Masukkan nama kecamatan"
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
