"use client";
import { CreateHeader } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/pengaturan-header/actions/create";
import { getProvinsi } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/pengaturan-header/actions/getProvinsi";
import { HeaderValidation } from "@/schemas/infromasi-lokasi/header/HeaderValidation";
import { Provinsi } from "@/types/wilayah/provinsi";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaUpload } from "react-icons/fa";
import { IoMdArrowRoundForward } from "react-icons/io";
import { toast } from "react-toastify";
import { z } from "zod";

function Form() {
  // handle image & icon
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<number | null>(null);

  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [iconName, setIconName] = useState<string | null>(null);
  const [iconSize, setIconSize] = useState<number | null>(null);
  const [selectedProvinsi, setSelectedProvinsi] = useState("");

  // preview for the image
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      setImageName(file.name);
      setImageSize(file.size);
    }
  };

  // Handle icon change
  const handleIconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedIcon(URL.createObjectURL(file));
      setIconName(file.name);
      setIconSize(file.size);
    }
  };

  const formatFileSize = (size: number) => {
    const kb = size / 1024;
    return kb > 1024 ? (kb / 1024).toFixed(2) + " MB" : kb.toFixed(2) + " KB";
  };
  // end handle image & icon

  const [provinces, setProvinces] = useState<Provinsi[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchProvinces = async () => {
      setLoading(true);
      try {
        const response = await getProvinsi();
        setProvinces(response.data ?? []);
      } catch (error) {
        const errorMessage =
          (error as Error).message || "Error fetching provinces.";
        toast.error(errorMessage);
      }
      setLoading(false);
    };
    fetchProvinces();
  }, []);

  if (loading) return <div>Loading...</div>;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const formValues = {
      ikon_path: formData.get("ikon_path"),
      foto_path: formData.get("foto_path"),
    };

    try {
      HeaderValidation.parse(formValues);
      const response = await CreateHeader(formData);
      if (response?.status === 400) {
        toast.error("Failed to create Header: " + response.message);
      } else {
        toast.success("Header created successfully!");
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        const allErrors = err.errors.map((e) => e.message).join("\n");
        toast.error(allErrors);
      }
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedProvinsi(event.target.value);
  };

  return (
    <div>
      <form onSubmit={handleFormSubmit}>
        <div className="max-w-2xl">
          <div className="form-control">
            <span className="label-text">
              Provinsi
              <span>
                <div className="tooltip tooltip-right ms-1" data-tip="Judul">
                  <span className="text-red-600 text-lg">*</span>
                </div>
              </span>
            </span>
            <select
              className="select select-bordered select-sm"
              name="provinsi"
              value={selectedProvinsi} // Mengaitkan value dengan state
              onChange={handleChange}
              required
            >
              <option disabled value="">
                Pilih Provinsi
              </option>
              {provinces.map((provinsi) => (
                <option key={provinsi.id} value={provinsi.id}>
                  {provinsi.provinsi}
                </option>
              ))}
            </select>
          </div>

          {/* Input for icon */}
          <label className="form-control mt-4">
            <div className="label">
              <span className="label-text">
                Unggah Ikon Provinsi
                <span>
                  <div
                    className="tooltip tooltip-right ms-1"
                    data-tip="Unggah ikon"
                  >
                    <label className="text-red-600 text-lg">*</label>
                  </div>
                </span>
              </span>
            </div>
            <div className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-300 border-dashed flex items-center justify-between">
              <div className="flex items-center">
                <FaUpload className="text-blue-950 me-4" size={28} />
                <div>
                  <p className="text-sm">
                    Drag your file or{" "}
                    <span className="text-blue-950 font-bold">browse</span>
                  </p>
                  <p className="text-center text-gray-400 text-xs leading-4">
                    Format icon PNG, SVG. Maksimal Ukuran 500 KB
                  </p>
                </div>
              </div>
              <div>
                <label>
                  <input
                    type="file"
                    name="ikon_path"
                    onChange={handleIconChange}
                    hidden
                  />
                  <div className="flex w-28 h-9 px-2 flex-col btn btn-outline btn-sm shadow text-xs font-semibold leading-4 items-center justify-center cursor-pointer focus:outline-none">
                    Browse File
                  </div>
                </label>
              </div>
            </div>
            {selectedIcon && (
              <div className="mt-4 w-full px-4 py-2 bg-gray-50 rounded-xl border border-gray-300 border-dashed flex">
                <Image
                  src={selectedIcon}
                  alt="Icon Preview"
                  quality={100}
                  width={100}
                  height={100}
                  className="h-auto max-h-12 rounded-lg border object-fill"
                />
                <div className="flex flex-col ms-2 justify-start">
                  <p className="font-semibold text-sm">{iconName}</p>
                  {iconSize && (
                    <p className="text-gray-400 text-xs">
                      {formatFileSize(iconSize)}
                    </p>
                  )}
                </div>
              </div>
            )}
          </label>

          {/* input foto */}
          <label className="form-control">
            <div className="label">
              <span className="label-text">
                Unggah Foto Header
                <span>
                  <div
                    className="tooltip tooltip-right ms-1"
                    data-tip="Unggah foto"
                  >
                    <label className="text-red-600 text-lg">*</label>
                  </div>
                </span>
              </span>
            </div>
            <div className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-300 border-dashed flex items-center justify-between">
              <div className="flex items-center">
                <FaUpload className="text-blue-950 me-4" size={28} />
                <div>
                  <p className="text-sm">
                    Drag your file or
                    <span className="text-blue-950 font-bold">browse</span>
                  </p>
                  <p className="text-center text-gray-400   text-xs leading-4">
                    Format foto JPEG, JPG, PNG. Maksimal Ukuran 1 MB
                  </p>
                </div>
              </div>
              <div className="">
                <div className="flex items-center justify-center">
                  <label>
                    <input
                      type="file"
                      name="foto_path"
                      onChange={handleImageChange}
                      hidden
                    />
                    <div className="flex w-28 h-9 px-2 flex-col btn btn-outline btn-sm shadow text-xs font-semibold leading-4 items-center justify-center cursor-pointer focus:outline-none">
                      Browse File
                    </div>
                  </label>
                </div>
              </div>
            </div>
            {selectedImage && (
              <div className="mt-4 w-full px-4 py-2 bg-gray-50 rounded-xl border border-gray-300 border-dashed flex">
                <Image
                  src={selectedImage}
                  alt="Preview"
                  quality={100}
                  width={100}
                  height={100}
                  className="h-auto max-h-12 rounded-lg border object-fill"
                />
                <div className="flex flex-col ms-2 justify-start">
                  <p className="font-semibold text-sm">{imageName}</p>
                  {imageSize && (
                    <p className="text-gray-400 text-xs">
                      {formatFileSize(imageSize)}
                    </p>
                  )}
                </div>
              </div>
            )}
          </label>

          <div className="flex justify-end mt-4">
            <Link
              href="/admin/menuSettings/informasi-lokasi/pengaturan-header"
              className="btn btn-outline btn-sm me-2"
            >
              Batalkan
            </Link>
            <button
              type="submit"
              className="btn bg-blue-950 btn-sm text-white hover:bg-blue-900"
            >
              Simpan
              <IoMdArrowRoundForward size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Form;
