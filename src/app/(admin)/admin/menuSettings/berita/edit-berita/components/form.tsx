"use client";
import { useState, useEffect } from "react";
import { FaUpload } from "react-icons/fa";
import {  IoMdArrowRoundForward } from "react-icons/io";
import { TbXboxXFilled } from "react-icons/tb";
import Image from "next/image";
import { toast } from "react-toastify";
import { Files } from "@/types/files";
import { splitNamePath } from "@/utils/splitNamePath";
import "react-toastify/dist/ReactToastify.css";
import { getOldMultipleFoto } from "@/app/(admin)/admin/menuSettings/berita/action/edit";
import { BeritaUpdateValidation } from "@/schemas/berita/beritaValidation";
import { UpdateBerita } from "@/app/(admin)/admin/menuSettings/berita/action/update";
import { z } from "zod";
import { Berita } from "@/types/pengaturan-menu/berita";

interface EditBeritaFormProps {
  berita: Berita;
}

interface ImageLink {
  url: string;
  name: string;
  size: number;
  file: File;
}

export default function FormEditBerita({ berita }: EditBeritaFormProps) {
  const [deletedAllMediaIds, setDeletedAllMediaIds] = useState<number[]>([]); // menampung array media yang akan dihapus
  const [isDraft, setIsDraft] = useState(false); 

  const formatFileSize = (size: number) => {
    const kb = size / 1024;
    return kb > 1024 ? (kb / 1024).toFixed(2) + " MB" : kb.toFixed(2) + " KB";
  };

  // handle multiple image
  const [selectedMultipleImages, setSelectedMultipleImages] = useState<
    ImageLink[]
  >([]);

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
  const removeMultipleImage = (index: number) => {
    const newImages = selectedMultipleImages.filter((_, i) => i !== index);
    setSelectedMultipleImages(newImages);
  };
  // end handle multiple image

  // getOldMultipleFoto
  const [oldFoto, setOldFoto] = useState<Files[]>([]);
  useEffect(() => {
    const fetchOldFoto = async () => {
      try {
        const response = await getOldMultipleFoto(berita.id);
        if (response.status === 200) {
          setOldFoto(response.data ?? []);
        } else {
          toast.error(response.message);
        }
      } catch (error) {
        const errorMessage =
          (error as Error).message || "Error fetching old Foto.";
        toast.error(errorMessage);
      }
    };
    fetchOldFoto();
  }, [berita?.id]);

  const removeOldFotoField = (id: number) => {
    // Tambahkan ID ke dalam array deletedLinkIds
    setDeletedAllMediaIds((prevIds) => [...prevIds, id]);
    // Hapus link dari state oldLink
    setOldFoto((prevLinks) => prevLinks.filter((link) => link.id !== id));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    formData.append("deletedAllMediaIds", JSON.stringify(deletedAllMediaIds));
    selectedMultipleImages.forEach((image) => {
      formData.append(`fotoState`, image.file);
    });

    const formValues = {
      judul: formData.get("judul") as string ,
      kontributor: formData.get("kontributor") as string ,
      deskripsi: formData.get("deskripsi") as string ,
      foto: selectedMultipleImages.map((image) => image.file),
      isDraft: isDraft,
    };

    try {
      BeritaUpdateValidation.parse(formValues);
      const response = await UpdateBerita(formData, berita.id, isDraft);
      if (response?.status === 400) {
        toast.error("Failed to update the news article: " + response.message);
      } else {
        toast.success("News article updated successfully!");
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
      <div>
        <form onSubmit={handleFormSubmit}>
          <div className="max-w-2xl">
            <div className="form-control">
              <span className="label-text">
                <div className="label">
                  Judul
                  <span>
                    <div
                      className="tooltip tooltip-right ms-1"
                      data-tip="Judul maksimal 30 karakter"
                    >
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </div>
              </span>
              <input
                name="judul"
                type="text"
                placeholder="Masukan Judul"
                defaultValue={berita.judul}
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
                    <div
                      className="tooltip tooltip-right ms-1"
                      data-tip="Kontributor maksimal 30 karakter"
                    >
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </div>
              </span>
              <input
                name="kontributor"
                type="text"
                placeholder="Masukan nama kontributor"
                defaultValue={berita.kontributor}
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
                <span className="label-text">Deskripsi Singkat</span>
              </div>
              <textarea
                name="deskripsi"
                className="textarea textarea-bordered h-24 w-full"
                placeholder="Deskripsi"
                defaultValue={berita.deskripsi ?? ""}
                maxLength={100}
              ></textarea>
              <div className="label">
                <span className="label-text-alt">Maksimal 100 karakter</span>
              </div>
            </div>

            {/* input foto multiple */}
            <div className="form-control mt-2">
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
                          <p className="font-semibold text-sm">
                            {image.name} {index}
                          </p>
                          <p className="text-gray-400 text-xs">
                            {formatFileSize(image.size)}
                          </p>
                        </div>
                      </div>
                      <div>
                        <button
                          type="button"
                          onClick={() => removeMultipleImage(index)}
                        >
                          <TbXboxXFilled size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {oldFoto.length > 0 && (
                <div>
                  {oldFoto.map((image, index) => (
                    <div
                      key={index}
                      className="mt-2 w-full px-4 py-2 rounded-xl border border-gray-300 border-dashed flex items-center justify-between"
                    >
                      <div className="flex">
                        <Image
                          src={`/api/getFile?path=${encodeURIComponent(
                            image.path
                          )}`}
                          alt={splitNamePath(image.path)}
                          quality={100}
                          width={80}
                          height={100}
                          className="h-auto max-h-12 rounded-lg border object-fill"
                        />
                        <div className="flex flex-col ms-2 justify-start">
                          <p className="font-semibold text-sm">
                            {splitNamePath(image.path)}
                          </p>
                          <p className="text-gray-400 text-xs">0.0MB</p>
                        </div>
                      </div>
                      <div>
                        <button
                          type="button"
                          onClick={() => removeOldFotoField(image.id)}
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
                <span className="label-text">Artikel</span>
              </div>
              <textarea
                name="artikel"
                defaultValue={berita.artikel ?? ""}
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
    </div>
  );
}
