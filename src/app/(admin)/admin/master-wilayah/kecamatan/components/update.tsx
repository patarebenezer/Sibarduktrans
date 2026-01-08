"use client";

import { getListProvinsiAll } from "@/app/(admin)/admin/master-wilayah/kabupaten/actions/list-provinsi";
import { getListKabupatenByProv } from "@/app/(admin)/admin/master-wilayah/kecamatan/actions/list-kabupaten";
import { update } from "@/app/(admin)/admin/master-wilayah/kecamatan/actions/update";
import { Kabupaten } from "@/types/wilayah/kabupaten";
import { Provinsi } from "@/types/wilayah/provinsi";
import { useEffect, useState } from "react";
import { Button, Input, Modal } from "react-daisyui";
import { CiEdit } from "react-icons/ci";
import Select from "react-select";
import { toast } from "react-toastify";

interface UpdateKecamatanProps {
  id: number;
  kabupaten_id: string;
  provinsi_id: string;
  kecamatan: string;
}

const UpdateKecamatan: React.FC<UpdateKecamatanProps> = ({
  id,
  kabupaten_id,
  provinsi_id,
  kecamatan,
}) => {
  const [newProvinsiId, setNewProvinsiId] = useState(provinsi_id);
  const [newKabupatenId, setNewKabupatenId] = useState(kabupaten_id);
  const [newKecamatan, setNewKecamatan] = useState(kecamatan);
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

    if (kabupaten.length == 0) {
      fetchKabupaten(provinsi_id);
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
                Provinsi <span className="text-red-600">*</span>
              </label>
              {/* Input field */}
              <Select
                className="w-full mb-2"
                name="provinsi_id"
                placeholder="Pilih provinsi..."
                value={
                  provinsi.find((options) => options.value === newProvinsiId) ??
                  null
                }
                onChange={(e) => {
                  setNewProvinsiId(e?.value as string);
                  fetchKabupaten(e?.value as string);
                }}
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
                options={kabupaten}
                placeholder={
                  kabupaten.length == 0
                    ? "Pilih provinsi dahulu..."
                    : "Pilih kabupaten..."
                }
                value={
                  kabupaten.find(
                    (options) => options.value === newKabupatenId
                  ) ?? null
                }
                onChange={(e) => setNewKabupatenId(e?.value as string)}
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
                value={newKecamatan}
                onChange={(e) => setNewKecamatan(e.target.value)}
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

export default UpdateKecamatan;
