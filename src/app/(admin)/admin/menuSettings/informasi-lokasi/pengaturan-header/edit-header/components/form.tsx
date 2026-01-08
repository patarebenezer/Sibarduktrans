"use client";
import { updateHeader } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/pengaturan-header/actions/update";
import { HeaderValidation } from "@/schemas/infromasi-lokasi/header/HeaderValidation";
import { Provinsi } from "@/types/wilayah/provinsi";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaUpload } from "react-icons/fa";
import { IoMdArrowRoundForward } from "react-icons/io";
import { toast } from "react-toastify";
import { z } from "zod";

interface EditContentFormProps {
  provinsi: Provinsi;
}

export default function FormEditHeader({ provinsi }: EditContentFormProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<number | null>(null);

  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [iconName, setIconName] = useState<string | null>(null);
  const [iconSize, setIconSize] = useState<number | null>(null);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const foto_path = formData.get("foto_path") as File | null;
    const ikon_path = formData.get("ikon_path") as File | null;

    const formValues = {
      ikon_path: ikon_path || provinsi.ikon_path,
      foto_path: foto_path || provinsi.foto_path,
    };

    try {
      HeaderValidation.parse(formValues);
      const response = await updateHeader(formData, provinsi.id);
      if (response?.status === 400) {
        toast.error("Failed to update Header: " + response.message);
      } else {
        toast.success("Header updated successfully!");
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        const allErrors = err.errors.map((e) => e.message).join("\n");
        toast.error(allErrors);
      }
    }
  };

  // preview for the image
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      setImageName(file.name);
      setImageSize(file.size);
    }
  };

  const fotoPathParts = provinsi.foto_path ? provinsi.foto_path.split("/") : [];
  const formatFileSize = (size: number) => {
    const kb = size / 1024;
    return kb > 1024 ? (kb / 1024).toFixed(2) + " MB" : kb.toFixed(2) + " KB";
  };

  const iconPathParts = provinsi.ikon_path ? provinsi.ikon_path.split("/") : [];
  const handleIconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedIcon(URL.createObjectURL(file));
      setIconName(file.name);
      setIconSize(file.size);
    }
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
              disabled
            >
              <option value="">{provinsi.provinsi}</option>
            </select>
          </div>

          <label className="form-control">
            <div className="label">
              <span className="label-text">
                Unggah Icon Provinsi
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
            <div className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-300 border-dashed flex items-center justify-between">
              <div className="flex items-center">
                <FaUpload className="text-blue-950 me-4" size={30} />
                <div>
                  <p>
                    Drag your file or{" "}
                    <span className="text-blue-950 font-bold">browse</span>
                  </p>
                  <p className="text-center text-gray-400   text-xs leading-4">
                    Format icon PNG, SVG. Maksimal Ukuran 500 KB
                  </p>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-center">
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
            </div>
            {selectedIcon ? (
              <div className="mt-4 w-full px-4 py-2 bg-gray-50 rounded-xl border border-gray-300 border-dashed flex">
                <Image
                  src={selectedIcon}
                  alt="Preview"
                  quality={100}
                  width={100}
                  height={100}
                  className="h-auto max-h-12 rounded-lg border object-fill"
                />
                <div className="flex flex-col ms-2 justify-start">
                  {iconName && (
                    <p className="font-semibold text-sm">{iconName}</p>
                  )}
                  {iconSize && (
                    <p className="text-gray-400 text-xs">
                      {formatFileSize(iconSize)}
                    </p>
                  )}
                </div>
              </div>
            ) : provinsi.ikon_path ? (
              <div className="mt-4 w-full px-4 py-2 bg-gray-50 rounded-xl border border-gray-300 border-dashed flex">
                <Image
                  src={`/api/getFile?path=${encodeURIComponent(
                    provinsi.ikon_path
                  )}`}
                  alt="Preview"
                  quality={100}
                  width={100}
                  height={100}
                  className="h-auto max-h-12 rounded-lg border object-fill"
                />
                <div className="flex flex-col ms-2 justify-start">
                  <p className="font-semibold text-sm">{iconPathParts}</p>
                  <p className="text-gray-400 text-xs">0.0 Kb</p>
                </div>
              </div>
            ) : null}
          </label>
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
            <div className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-300 border-dashed flex items-center justify-between">
              <div className="flex items-center">
                <FaUpload className="text-blue-950 me-4" size={30} />
                <div>
                  <p>
                    Drag your file or{" "}
                    <span className="text-blue-950 font-bold">browse</span>
                  </p>
                  <p className="text-center text-gray-400   text-xs leading-4">
                    Format foto JPEG, JPG, PNG. Maksimal Ukuran 1 MB
                  </p>
                </div>
              </div>
              <div>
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
            {selectedImage ? (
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
                  {imageName && (
                    <p className="font-semibold text-sm">{imageName}</p>
                  )}
                  {imageSize && (
                    <p className="text-gray-400 text-xs">
                      {formatFileSize(imageSize)}
                    </p>
                  )}
                </div>
              </div>
            ) : provinsi.foto_path ? (
              <div className="mt-4 w-full px-4 py-2 bg-gray-50 rounded-xl border border-gray-300 border-dashed flex">
                <Image
                  src={`/api/getFile?path=${encodeURIComponent(
                    provinsi.foto_path
                  )}`}
                  alt="Preview"
                  quality={100}
                  width={100}
                  height={100}
                  className="h-auto max-h-12 rounded-lg border object-fill"
                />
                <div className="flex flex-col ms-2 justify-start">
                  <p className="font-semibold text-sm">{fotoPathParts}</p>
                  <p className="text-gray-400 text-xs">0.0 Kb</p>
                </div>
              </div>
            ) : null}
          </label>
          <div className="flex justify-end mt-4">
            <Link
              href="/admin/menuSettings/content"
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
