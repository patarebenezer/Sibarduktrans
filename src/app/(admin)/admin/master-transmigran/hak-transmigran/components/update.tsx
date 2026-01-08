"use client";

import { getHakTransmigran } from "@/app/(admin)/admin/master-transmigran/hak-transmigran/actions/list";
import { update } from "@/app/(admin)/admin/master-transmigran/hak-transmigran/actions/update";
import { HakTransmigran } from "@/types/master-transmigran/hak_transmigran";
import { useEffect, useState } from "react";
import { Button, Textarea } from "react-daisyui";
import { CiEdit } from "react-icons/ci";
import { toast } from "react-toastify";

const UpdateHakTransmigran: React.FC = () => {
  const [newDeskripsi, setNewDeskripsi] = useState("");
  const [id, setId] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const check = async () => {
      setIsLoading(true);
      try {
        const dataHakTransmigran = await getHakTransmigran();
        if (dataHakTransmigran.status == 200) {
          const data = dataHakTransmigran.data as HakTransmigran[];
          setNewDeskripsi(data[0].deskripsi);
          setId(data[0].id);
        }
        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setIsLoading(false);
      }
    };

    check();
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);

    const response = await update(formData, id);

    if (response.status == 200) {
      toast.success(response.message);
      setIsOpen(false);
    } else {
      toast.error(response.message);
    }
  };

  return (
    <div>
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-blue-900 text-white hover:bg-blue-800 btn-sm rounded-md font-medium"
      >
        Edit <CiEdit />
      </Button>

      {/* Modal */}
      <div className={`modal ${isOpen ? "modal-open" : ""}`}>
        <div className="modal-box max-w-3xl w-full p-6">
          {/* Use max-w-3xl for a larger width */}
          <form onSubmit={handleSubmit}>
            {isLoading ? (
              <div className="skeleton w-full h-20 my-5 rounded-md"></div>
            ) : (
              <div>
                <label className="font-bold text-lg mb-4">
                  Deskripsi <span className="text-red-600">*</span>
                </label>
                <Textarea
                  name="deskripsi"
                  placeholder="Masukkan nama hak_transmigran"
                  className="input input-bordered w-full mb-2"
                  value={newDeskripsi}
                  rows={30}
                  onChange={(e) => setNewDeskripsi(e.target.value)}
                />
                <p className="text-sm text-gray-500">Maksimal 30 Karakter</p>
              </div>
            )}

            {/* Modal action buttons */}
            <div className="modal-action">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="btn btn-outline"
              >
                Batalkan
              </button>
              <button type="submit" className="btn bg-blue-900 text-white">
                Simpan <span className="ml-2">&rarr;</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateHakTransmigran;
