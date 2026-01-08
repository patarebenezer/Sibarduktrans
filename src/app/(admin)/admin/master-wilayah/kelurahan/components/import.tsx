"use client";

import { importCSV } from "@/app/(admin)/admin/master-wilayah/kelurahan/actions/import";
import { useState } from "react";
import { Button, Input, Modal } from "react-daisyui";
import { IoFileTray } from "react-icons/io5";
import { toast } from "react-toastify";

export default function ImportKelurahan() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    const fileInput = (event.target as HTMLFormElement).elements.namedItem(
      "file"
    ) as HTMLInputElement;
    const file = fileInput?.files?.[0];
    if (!file) {
      toast.error("Please select a file.");
      return;
    }
    if (!file.name.endsWith(".csv")) {
      toast.error("Please upload a CSV file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e?.target?.result as string;
      if (text) {
        const rows = text.split("\n").map((row) => row.split(","));

        const response = await importCSV(rows);

        if (response.status == 200) {
          toast.success(response.message);
          setIsOpen(false); // Close the modal
          setIsLoading(false);
        } else {
          toast.error(response.message);
          setIsLoading(false);
        }
      } else {
        toast.error("Failed to read the file.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div>
      {/* Button to trigger the modal */}
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-green-900 text-white hover:bg-green-800 btn-sm rounded-md font-medium"
      >
        Import <IoFileTray />
      </Button>

      {/* Modal */}
      <Modal open={isOpen}>
        <Modal.Body>
          <form onSubmit={handleSubmit}>
            <div>
              <label className="font-bold text-lg mb-4">
                File CSV <span className="text-red-600">*</span>
              </label>
              {/* Input field */}
              <Input
                type="file"
                name="file"
                placeholder="Masukkan file"
                className="file-input file-input-ghost w-full mt-2 mb-2"
                maxLength={30}
              />
              <p className="text-sm text-gray-500">Format File : CSV</p>
            </div>

            <div className="modal-action">
              <a
                href="/template-import/data-kelurahan.csv"
                download="template-import-agama.csv"
                className="btn bg-green-900 hover:bg-green-800 text-white"
              >
                Download Template Import
              </a>
              <Button
                type="button"
                onClick={() => setIsOpen(false)}
                className="btn-outline"
              >
                Batalkan
              </Button>
              <Button
                type="submit"
                className="bg-blue-900 hover:bg-blue-800 text-white"
              >
                {isLoading ? (
                  <span className="loading loading-spinner loading-md"></span>
                ) : (
                  <span>
                    Simpan <span className="ml-2">&rarr;</span>
                  </span>
                )}
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
