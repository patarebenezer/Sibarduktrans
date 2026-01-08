"use client";
import React, { useState } from "react";
import { IoMdArrowRoundForward } from "react-icons/io";
import { FaUpload } from "react-icons/fa";
import Image from "next/image";
import { z } from "zod";
import { TbXboxXFilled } from "react-icons/tb";
import { BeritaStoreValidation } from "@/schemas/berita/beritaValidation";
import { CreateBerita } from "@/app/(admin)/admin/menuSettings/berita/action/create";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface ImageLink {
  url: string;
  name: string;
  size: number;
  file: File;
}

function Form() {
  // handle multiple image
  const [selectedMultipleImages, setSelectedMultipleImages] = useState<ImageLink[]>([]);
  const [isDraft, setIsDraft] = useState(false); 

  const handleMultipleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;
    if (files) {
      const updatedImages = Array.from(files).map((file) => ({
        url: URL.createObjectURL(file),
        name: file.name,
        size: file.size,
        file: file,
      }));
      setSelectedMultipleImages(updatedImages);
    }
  };
  // end handle multiple image

  const formatFileSize = (size: number) => {
    const kb = size / 1024;
    return kb > 1024 ? (kb / 1024).toFixed(2) + " MB" : kb.toFixed(2) + " KB";
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event?.target as HTMLFormElement || new HTMLFormElement());

    
    const formValues = {
      judul: formData.get("judul") as string ,
      kontributor: formData.get("kontributor") as string ,
      deskripsi: formData.get("deskripsi") as string ,
      foto: selectedMultipleImages.map((image) => image.file),
      isDraft: isDraft,
    };
    
    try {
      BeritaStoreValidation.parse(formValues);
      const response = await CreateBerita(formData, isDraft);
      if (response?.status === 400) {
        toast.error("Failed to create Content: " + response.message);
      } else {
        toast.success("Content created successfully!");
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        err.errors.forEach(e => {
          toast.error(e.message);
        });
      }
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="max-w-2xl">
          <div className="form-control">
            <span className="label-text">
              <div className="label">
                Judul
                <span>
                  <div className="tooltip tooltip-right ms-1" data-tip="Judul maksimal 30 karakter">
                    <span className="text-red-600 text-lg">*</span>
                  </div>
                </span>
              </div>
            </span>
            <input
              name="judul"
              type="text"
              placeholder="Masukan Judul"
              className="input input-bordered input-sm w-full"
              maxLength={30}
              required
            />
            <div className="label mb-0">
              <span className="label-text-alt">Maksimal 30 Karakter</span>
            </div>
          </div>

          <div className="form-control">
            <span className="label-text">
              <div className="label">
                Kontributor
                <span>
                  <div className="tooltip tooltip-right ms-1" data-tip="Kontributor maksimal 30 karakter">
                    <span className="text-red-600 text-lg">*</span>
                  </div>
                </span>
              </div>
            </span>
            <input
              name="kontributor"
              type="text"
              placeholder="Masukan nama kontributor"
              className="input input-bordered input-sm w-full"
              maxLength={30}
              required
            />
            <div className="label mb-0">
              <span className="label-text-alt">Maksimal 30 Karakter</span>
            </div>
          </div>

          <div className="form-control">
            <div className="label">
              <span className="label-text">
                Deskripsi Singkat
              </span>
            </div>
            <textarea
              name="deskripsi"
              className="textarea textarea-bordered h-24 w-full"
              placeholder="Deskripsi"
              maxLength={100}
            ></textarea>
            <div className="label">
              <span className="label-text-alt">Maksimal 100 karakter</span>
            </div>
          </div>

          <div className="form-control mt-2">
            <div className="label">
              <span className="label-text">
                Unggah Foto
              </span>
            </div>
            <div className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-300 border-dashed flex items-center justify-between">
              <div className="flex items-center">
                <FaUpload className="text-blue-950 me-4" size={28} />
                <div>
                  <p className="text-sm">
                    Drag your file or
                    <span className="text-blue-950 font-bold"> browse</span>
                  </p>
                  <p className="text-center text-gray-400 text-xs leading-4">
                    Format foto JPEG, JPG, PNG. Maksimal Ukuran 1 MB
                  </p>
                </div>
              </div>
              <div className="">
                <div className="flex items-center justify-center">
                  <label>
                    <input
                      type="file"
                      name="foto"
                      onChange={handleMultipleImageChange}
                      multiple
                      hidden
                    />
                    <div className="flex w-28 h-9 px-2 flex-col btn btn-outline btn-sm shadow text-xs font-semibold leading-4 items-center justify-center cursor-pointer focus:outline-none">
                      Browse File
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Render images */}
            {selectedMultipleImages.length > 0 && (
              <div className="mt-2">
                {selectedMultipleImages.map((image, index) => (
                  <div
                    key={index}
                    className="mt-2 w-full px-4 py-2 rounded-xl border border-gray-300 border-dashed flex items-center justify-between"
                  >
                    <div className="flex">
                      <Image
                        src={image.url}
                        alt={image.name}
                        quality={100}
                        width={80}
                        height={100}
                        className="h-auto max-h-12 rounded-lg border object-fill"
                      />
                      <div className="flex flex-col ms-2 justify-start">
                        <p className="font-semibold text-sm">{image.name}</p>
                        <p className="text-gray-400 text-xs">
                          {formatFileSize(image.size)}
                        </p>
                      </div>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          const updatedImages = selectedMultipleImages.filter(
                            (_, i) => i !== index
                          );
                          setSelectedMultipleImages(updatedImages);
                        }}
                      >
                        <TbXboxXFilled size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-control">
            <div className="label">
              <span className="label-text">
                Artikel
              </span>
            </div>
            <textarea
              name="artikel"
              className="textarea textarea-bordered h-24 w-full"
              placeholder="Isi Artikel"
            ></textarea>
          </div>

          <div className="flex justify-end mt-4">
          <button
              type="submit"
              onClick={() => setIsDraft(true)} // Set isDraft to true
              className="btn btn-outline btn-sm me-2"
            >
              Simpan sebagai draft
            </button>
            <button
              type="submit"
              onClick={() => setIsDraft(false)}
              className="btn bg-blue-950 btn-sm text-white hover:bg-blue-900"
            >
              Publish
              <IoMdArrowRoundForward size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Form;
