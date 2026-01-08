"use client";
import React, {useState} from "react";
import { IoMdArrowRoundForward } from "react-icons/io";
import { FaUpload } from "react-icons/fa";
import { Create } from "../../actions/create";
import Link from "next/link";
import Image from "next/image";
import { ContentValidation } from "@/schemas/content/validationSchema";
import { z } from "zod";
import { toast } from "react-toastify";

function Form() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<number | null>(null);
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

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);

    const formValues = Object.fromEntries(formData.entries());

    
    try {
      ContentValidation.parse(formValues);
      const response = await Create(formData);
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
  
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="max-w-2xl">
            <div className="form-control">
              <span className="label-text">
                Judul
                <span>
                  <div className="tooltip tooltip-right ms-1" data-tip="Judul">
                    <span className="text-red-600 text-lg">*</span>
                  </div>
                </span>
              </span>
              <input
                name="judul"
                type="text"
                placeholder="Type here"
                className="input input-bordered input-sm w-full"
                required
              />
              <div className="label mb-0">
                <span className="label-text-alt">Maksimal 30 Karakter</span>
              </div>
            </div>
            

            <div className="form-control">
              <span className="label-text">
                Deskripsi
                <span>
                  <div
                    className="tooltip tooltip-right ms-1"
                    data-tip="Deskripsi"
                  >
                    <span className="text-red-600 text-lg">*</span>
                  </div>
                </span>
              </span>
              <textarea
                name="deskripsi"
                className="textarea textarea-bordered h-24 w-full"
                placeholder="Bio"
                required
              ></textarea>
              <div className="label">
                <span className="label-text-alt">Maksimal 100 karakter</span>
              </div>
            </div>

            <div className="form-control">
              <span className="label-text">
                Alamat Website
                <span>
                  <div
                    className="tooltip tooltip-right ms-1"
                    data-tip="Alamat Website"
                  >
                    <span className="text-red-600 text-lg">*</span>
                  </div>
                </span>
              </span>
              <div className="join join-horizontal">
                <span className="input input-sm input-bordered join-item flex items-center">
                  https://
                </span>
                <input
                  name="alamat_url"
                  className="input input-bordered input-sm join-item w-full"
                  placeholder="Masukan alamat web."
                  required
                />
              </div>
            </div>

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
                    <input type="file" name="foto_path" onChange={handleImageChange} hidden />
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
                    <p className="text-gray-400 text-xs">{formatFileSize(imageSize)}</p>
                  )}
                </div>
              </div>
            )}
          </label>
          <div className="flex justify-end mt-4">
            <Link href="/admin/menuSettings/content" className="btn btn-outline btn-sm me-2">Batalkan</Link>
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
