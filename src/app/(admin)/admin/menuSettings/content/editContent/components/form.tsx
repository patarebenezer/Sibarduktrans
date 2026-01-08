"use client";
import React, {useState} from "react";
import { FaUpload } from "react-icons/fa";
import { Konten } from "@/types/konten";
import { UpdateContent } from "@/app/(admin)/admin/menuSettings/content/actions/update";
import Link from "next/link";
import { IoMdArrowRoundForward } from "react-icons/io";
import Image from "next/image";
import { ContentValidation } from "@/schemas/content/validationSchema";
import { z } from "zod";
import { toast } from "react-toastify";

interface EditContentFormProps {
  konten: Konten;
}

export default function FormEdit({ konten }: EditContentFormProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<number | null>(null);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const file = formData.get('foto_path') as File | null;

    const formValues = {
      judul: formData.get('judul'),
      deskripsi: formData.get('deskripsi'),
      alamat_url: formData.get('alamat_url'),
      foto_path: file || konten.foto_path,
    };


    try {
      ContentValidation.parse(formValues);
      const response = await UpdateContent(formData, konten.id); 
      if (response?.status === 400) {
        toast.error("Failed to create Content: " + response.message);
      } else {
        toast.success("Content created successfully!");
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        const allErrors = err.errors.map(e => e.message).join("\n");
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

  const formatFileSize = (size: number) => {
    const kb = size / 1024;
    return kb > 1024 ? (kb / 1024).toFixed(2) + ' MB' : kb.toFixed(2) + ' KB';
  };

  const fotoPathParts = konten.foto_path ? konten.foto_path.split('/') : [];
  return (
    <div>
      <form onSubmit={handleFormSubmit}>
        <div className="max-w-2xl">
          <label className="form-control">
            <div className="label">
              <span className="label-text">
                Judul 
                <span>
                  <div className="tooltip tooltip-right ms-1" data-tip="Judul">
                    <label className="text-red-600 text-lg">*</label>
                  </div>
                </span>
              </span>
            </div>
            <input
              name="judul"
              type="text"
              placeholder="Type here"
              className="input input-bordered input-sm w-full"
              defaultValue={konten.judul}
              required
            />
            <div className="label mb-0">
              <span className="label-text-alt">Maksimal 30 Karakter</span>
            </div>
          </label>

          <label className="form-control">
            <div className="label">
              <span className="label-text">
                Deskripsi
                <span>
                  <div
                    className="tooltip tooltip-right ms-1"
                    data-tip="Deskripsi"
                  >
                    <label className="text-red-600 text-lg">*</label>
                  </div>
                </span>
              </span>
            </div>
            <textarea
              name="deskripsi"
              className="textarea textarea-bordered h-24 w-full"
              placeholder="Bio"
              defaultValue={konten.deskripsi}
              required
            ></textarea>
            <div className="label">
              <span className="label-text-alt">Maksimal 100 karakter</span>
            </div>
          </label>

          <label className="form-control">
            <div className="label">
              <span className="label-text">
                Alamat Website
                <span>
                  <div
                    className="tooltip tooltip-right ms-1"
                    data-tip="Alamat Website"
                  >
                    <label className="text-red-600 text-lg">*</label>
                  </div>
                </span>
              </span>
            </div>
            <div className="join join-horizontal">
              <label className="input input-sm input-bordered join-item flex items-center">
                https://
              </label>
              <input
                name="alamat_url"
                className="input input-bordered input-sm join-item w-full"
                placeholder="Masukan alamat web."
                defaultValue={konten.alamat_url}
                required
              />
            </div>
          </label>

          <label className="form-control">
            <div className="label">
              <span className="label-text">
                Unggah Foto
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
                    <input type="file" name="foto_path" onChange={handleImageChange} hidden />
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
                    <p className="font-semibold text-sm">
                      {imageName}
                    </p>
                  )}
                  {imageSize && (
                    <p className="text-gray-400 text-xs">
                      {formatFileSize(imageSize)}
                    </p>
                  )}
                </div>
              </div>
            ) : konten.foto_path ? (
              <div className="mt-4 w-full px-4 py-2 bg-gray-50 rounded-xl border border-gray-300 border-dashed flex">
                <Image
                  src={`/api/getFile?path=${encodeURIComponent(konten.foto_path)}`}
                  alt="Preview"
                  quality={100}
                  width={100}
                  height={100}
                  className="h-auto max-h-12 rounded-lg border object-fill"
                />
                <div className="flex flex-col ms-2 justify-start">
                  <p className="font-semibold text-sm">
                    {fotoPathParts}
                  </p>
                  <p className="text-gray-400 text-xs">
                    0.0 Kb
                  </p>
                </div>
              </div>
            ) : null}
          </label>
          <div className="flex justify-end mt-4">
            <Link href="/admin/menuSettings/content" className="btn btn-outline btn-sm me-2">Batalkan</Link>
            <button type="submit" className="btn bg-blue-950 btn-sm text-white hover:bg-blue-900">
              Simpan
              <IoMdArrowRoundForward size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
