"use client";
import { InfoLokasi } from "@/types/pengaturan-menu/info_lokasi";
import { useState, useEffect } from "react";
import { FaUpload } from "react-icons/fa";
import { IoIosAdd, IoMdArrowRoundForward } from "react-icons/io";
import { RiDeleteBin6Line } from "react-icons/ri";
import { TbXboxXFilled } from "react-icons/tb";
import Select, { SingleValue } from "react-select";
import { getListProvinsiAll } from "@/app/(admin)/admin/master-wilayah/kabupaten/actions/list-provinsi";
import { Provinsi } from "@/types/wilayah/provinsi";
import { getListKabupatenByProv } from "@/app/(admin)/admin/master-wilayah/kecamatan/actions/list-kabupaten";
import { Kabupaten } from "@/types/wilayah/kabupaten";
import Image from "next/image";
import {
  getFotoProfil,
  getOldMultipleFiles,
  getOldMultipleFoto,
} from "@/app/(admin)/admin/menuSettings/informasi-lokasi/action/edit";
import { toast } from "react-toastify";
import { Files } from "@/types/files";
import { splitNamePath } from "@/utils/splitNamePath";
import Link from "next/link";
import "react-toastify/dist/ReactToastify.css";
import { InfoLokasiValidation } from "@/schemas/infromasi-lokasi/InfoLokasiValidation";
import { z } from "zod";
import { UpdateInfoLokasi } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/action/update";

interface EditLokasiFormProps {
  lokasi: InfoLokasi;
}
type OptionType = { value: string; label: string };
interface VideoLink {
  link: string;
}

interface ImageLink {
  url: string;
  name: string;
  size: number;
  file: File;
}

interface VideoState {
  url: string;
  name: string;
  size: number;
  file: File;
}

export default function FormEditLokasi({ lokasi }: EditLokasiFormProps) {
  const [deletedAllMediaIds, setDeletedAllMediaIds] = useState<number[]>([]); // menampung array media yang akan dihapus
  const [provinsi, setProvinsi] = useState<{ value: string; label: string }[]>(
    []
  );

  const [kabupaten, setKabupaten] = useState<
    { value: string; label: string }[]
  >([]);

  const [selectedProvinsi, setSelectedProvinsi] = useState(lokasi.provinsi_id);
  const [selectedKabupaten, setSelectedKabupaten] = useState<string | null>(
    lokasi.kabupaten_id
  );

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

  useEffect(() => {
    if (selectedProvinsi) {
      fetchKabupaten(selectedProvinsi);
    }
  }, [selectedProvinsi]);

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

  // Handling province change
  const handleProvinsiChange = (selectedOption: SingleValue<OptionType>) => {
    setSelectedProvinsi(selectedOption?.value || "");
    setSelectedKabupaten(null); // Reset kabupaten when provinsi changes
  };

  // Handling kabupaten change
  const handleKabupatenChange = (selectedOption: SingleValue<OptionType>) => {
    setSelectedKabupaten(selectedOption?.value || "");
  };

  // preview for the image
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<number | null>(null);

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
    return kb > 1024 ? (kb / 1024).toFixed(2) + " MB" : kb.toFixed(2) + " KB";
  };

  // get foto profil
  const [fotoProfile, setFotoProfile] = useState<{ path: string } | null>(null);
  useEffect(() => {
    const fetchFotoProfil = async () => {
      const result = await getFotoProfil(lokasi.id);
      if (result.status === 200 && result.data) {
        setFotoProfile(result.data);
      } else {
        toast.error(result.message);
      }
    };

    fetchFotoProfil();
  }, [lokasi.id]);

  const fotoPathParts = fotoProfile?.path ? fotoProfile.path.split("/") : [];

  // handle multiple video
  const [selectedMultipleVideos, setSelectedMultipleVideos] = useState<VideoState[]>([]);

  const handleMultipleVideoChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;
    if (files) {
      const updatedVideos = Array.from(files).map((file) => ({
        url: URL.createObjectURL(file),
        name: file.name,
        size: file.size,
        file: file,
      }));
      setSelectedMultipleVideos(updatedVideos);
    }
  };

  // handle multiple image
  const [selectedMultipleImages, setSelectedMultipleImages] = useState<ImageLink[]>([]);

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

  const [videoLinks, setVideoLinks] = useState<VideoLink[]>([]);
  // embed link
  const handleVideoLinkChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newLinks = [...videoLinks];
    newLinks[index].link = e.target.value;
    setVideoLinks(newLinks);
  };

  const addVideoLinkField = () => {
    setVideoLinks([...videoLinks, { link: "" }]);
  };

  const removeVideoLinkField = (index: number) => {
    const newLinks = videoLinks.filter((_, i) => i !== index);
    setVideoLinks(newLinks);
  };

  // get old multiple video
  const [oldVideo, setOldVideo] = useState<Files[]>([]);
  const [updatedLinks, setUpdatedLinks] = useState<{ id: number; path: string }[]>([]);
  useEffect(() => {
    const fetchOldVIdeo = async () => {
      try {
        const response = await getOldMultipleFiles(lokasi.id,"video");
        if (response.status === 200) {
          setOldVideo(response.data ?? []);
        } else {
          toast.error(response.message);
        }
      } catch (error) {
        const errorMessage =
          (error as Error).message || "Error fetching old video.";
        toast.error(errorMessage);
      }
    };
    fetchOldVIdeo();
  }, [lokasi?.id]);

  const handleOldLinkChange = (id: number, newValue: string) => {
    setUpdatedLinks((prevLinks) =>
      prevLinks.map((link) =>
        link.id === id ? { ...link, path: newValue } : link
      )
    );
    setUpdatedLinks((prevUpdatedLinks) => {
      const existingLink = prevUpdatedLinks.find(link => link.id === id);
      if (existingLink) {
        // Jika link sudah ada, update path-nya
        return prevUpdatedLinks.map(link => 
          link.id === id ? { ...link, path: newValue } : link
        );
      } else {
        // Jika link belum ada, tambahkan ke updatedLinks
        return [...prevUpdatedLinks, { id, path: newValue }];
      }
    });
  };

  const removeOldVideoField = (id: number) => {
    // Tambahkan ID ke dalam array deletedLinkIds
    setDeletedAllMediaIds((prevIds) => [...prevIds, id]);
    // Hapus link dari state oldLink
    setOldVideo((prevLinks) => prevLinks.filter((link) => link.id !== id));
  };

  // getOldMultipleLink
  const [oldLink, setOldLink] = useState<Files[]>([]);
  useEffect(() => {
    const fetchOldLink = async () => {
      try {
        const response = await getOldMultipleFiles(lokasi.id, "embed_link");
        if (response.status === 200) {
          setOldLink(response.data ?? [])
        } else {
          toast.error(response.message);
        }
      } catch (error) {
        const errorMessage =
          (error as Error).message || "Error fetching old Link.";
        toast.error(errorMessage);
      }
    };
    fetchOldLink();
  }, [lokasi?.id]);

  const removeOldLinkField = (id: number) => {    
    // Tambahkan ID ke dalam array deletedLinkIds
    setDeletedAllMediaIds((prevIds) => [...prevIds, id]);
    // Hapus link dari state oldLink
    setOldLink((prevLinks) => prevLinks.filter((link) => link.id !== id));
  };
  

  // getOldMultipleFoto
  const [oldFoto, setOldFoto] = useState<Files[]>([]);
  useEffect(() => {
    const fetchOldFoto = async () => {
      try {
        const response = await getOldMultipleFoto(lokasi.id);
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
  }, [lokasi?.id]);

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

    selectedMultipleVideos.forEach((video) => {
      formData.append(`videoState`, video.file); 
    });

    selectedMultipleImages.forEach((image) => {
      formData.append(`fotoState`, image.file); 
    });

    const embedSoloInput = formData.get("embed_link") as string | null;
    // Jika embedSoloInput tidak null dan bukan string kosong, tambahkan ke formData
    if (embedSoloInput) {
      formData.append(`embedState`, embedSoloInput); 
    }

    videoLinks.forEach((videoLink) => {
      formData.append(`embedState`, videoLink.link); 
    });

    updatedLinks.forEach((link) => {
      formData.append(`UpdateOldEmbedLink[${link.id}]`, link.path);
    });

    const formValues = {
      embed_link: [
        embedSoloInput,
        ...videoLinks.map(videoLink => videoLink.link) 
      ].filter(Boolean),
      old_embed_link: updatedLinks.map((link) => link.path),
      foto_profil: formData.get("foto_profil") as File | null,
      video:  selectedMultipleVideos.map((video) =>  video.file),
      foto: selectedMultipleImages.map((image) => image.file),
      dokumen: formData.get("dokumen") as File | null,
    };

    try {
      InfoLokasiValidation.parse(formValues);
      const response = await UpdateInfoLokasi(formData, lokasi.id); 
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
      <div className="max-w-2xl">
        <form onSubmit={handleFormSubmit}>
          {/* informasi wilayah */}
          <div className="collapse collapse-arrow gap-2 h-auto">
            <input type="radio" name="my-accordion-2" defaultChecked />
            <div className="collapse-title text-md font-semibold bg-indigo-50 rounded-2xl">
              Informasi Wilayah
            </div>
            <div className="collapse-content">
              <div className="form-control">
                <span className="label-text">
                  Provinsi
                  <span>
                    <div
                      className="tooltip tooltip-right ms-1"
                      data-tip="Judul"
                    >
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </span>
                <Select
                  className="w-full mb-2"
                  name="provinsi_id"
                  onChange={handleProvinsiChange}
                  placeholder="Pilih provinsi..."
                  options={provinsi}
                  value={
                    provinsi.find(
                      (options) => options.value == selectedProvinsi
                    ) || null
                  }
                  instanceId="provinsi-select"
                />
                <span className="label-text">
                  Kabupaten/Kota
                  <span>
                    <div
                      className="tooltip tooltip-right ms-1"
                      data-tip="Judul"
                    >
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </span>
                <Select
                  className="w-full mb-2 h-auto"
                  name="kabupaten_id"
                  onChange={handleKabupatenChange}
                  placeholder={
                    kabupaten.length === 0
                      ? "Pilih provinsi dahulu..."
                      : "Pilih kabupaten..."
                  }
                  options={kabupaten}
                  value={
                    kabupaten.find(
                      (options) => options.value == selectedKabupaten
                    ) || null
                  }
                   menuPosition="fixed"
                  instanceId="kab-select"
                />
              </div>
            </div>
          </div>

          <div className="collapse collapse-arrow gap-2">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title text-md font-semibold bg-indigo-50 rounded-2xl">
              Informasi Lokasi
            </div>
            <div className="collapse-content">
              <div className="form-control">
                <span className="label-text">
                  Nama Lokasi
                  <span>
                    <div
                      className="tooltip tooltip-right ms-1"
                      data-tip="Judul"
                    >
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </span>
                <input
                  name="nama_lokasi"
                  type="text"
                  placeholder="Type here"
                  defaultValue={lokasi.nama_lokasi}
                  className="input input-bordered input-sm py-4 w-full"
                  required
                />
              </div>
              {/* input foto */}
              <div className="form-control mt-2">
                <div className="label">
                  <span className="label-text">
                    Unggah Foto Profil Lokasi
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
                          name="foto_profil"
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
                ) : fotoProfile?.path ? (
                  <div className="mt-4 w-full px-4 py-2 rounded-xl border border-gray-300 border-dashed flex">
                    <Image
                      src={`/api/getFile?path=${encodeURIComponent(
                        fotoProfile.path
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
              </div>

              <div className="form-control mt-2">
                <span className="label-text">
                  Deskripsi
                  <span>
                    <div
                      className="tooltip tooltip-right ms-1"
                      data-tip="Judul"
                    >
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </span>
                <textarea
                  name="deskripsi"
                  placeholder="Deskripsi"
                  className="textarea textarea-bordered textarea-sm w-full"
                  defaultValue={lokasi.deskripsi ?? ""}
                  maxLength={100}
                  required
                ></textarea>
                <div className="label mb-0">
                  <span className="label-text-alt">Maksimal 100 Karakter</span>
                </div>
              </div>
            </div>
          </div>

          {/* video, foto, dokumen */}
          <div className="collapse collapse-arrow gap-2">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title text-md font-semibold bg-indigo-50 rounded-2xl ">
              Video, Foto, dan Dokumen
            </div>
            <div className="collapse-content">
              {/* multiple video */}
              <div className="form-control mt-2">
                <div className="label">
                  <span className="label-text">
                    Unggah Video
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
                        Upload file format Video maksimal ukuran 25 MB
                      </p>
                    </div>
                  </div>
                  <div className="">
                    <div className="flex items-center justify-center">
                      <label>
                        <input
                          type="file"
                          name="video"
                          onChange={handleMultipleVideoChange}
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

                {selectedMultipleVideos.length > 0 && (
                  <div className="mt-2">
                    {selectedMultipleVideos.map((video, index) => (
                      <div
                        key={index}
                        className="mt-2 w-full px-4 py-2 rounded-xl border border-gray-300 border-dashed flex items-center justify-between"
                      >
                        <div className="flex">
                          <video
                            src={video.url}
                            muted
                            autoPlay
                            loop
                            className="h-auto max-h-12 max-w-16 rounded-lg border object-fill"
                          />
                          <div className="flex flex-col ms-2 justify-start">
                            <p className="font-semibold text-sm">
                              {video.name}
                            </p>
                            <p className="text-gray-400 text-xs">
                              {formatFileSize(video.size)}
                            </p>
                          </div>
                        </div>
                        <div>
                          <button
                            type="button"
                            onClick={() => {
                              const updatedVideos =
                                selectedMultipleVideos.filter(
                                  (_, i) => i !== index
                                );
                              setSelectedMultipleVideos(updatedVideos);
                            }}
                          >
                            <TbXboxXFilled size={20} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {oldVideo.length > 0 && (
                  <div className="mt-2">
                    {oldVideo.map((video, index) => (
                      <div
                        key={index}
                        className="mt-2 w-full px-4 py-2 rounded-xl border border-gray-300 border-dashed flex items-center justify-between"
                      >
                        <div className="flex">
                          <video
                            src={`/api/getFile?path=${encodeURIComponent(
                              video.path
                            )}`}
                            muted
                            autoPlay
                            loop
                            className="h-auto max-h-12 max-w-16 rounded-lg border object-fill"
                          />
                          <div className="flex flex-col ms-2 justify-start">
                            <p className="font-semibold text-sm">
                              {splitNamePath(video.path)}
                            </p>
                            <p className="text-gray-400 text-xs">0.0MB</p>
                          </div>
                        </div>
                        <div>
                          <button
                            type="button"
                            onClick={() => removeOldVideoField(video.id)}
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
                    Embed Link Video
                    <span>
                      <div className="tooltip tooltip-right ms-1">
                        <label className="text-red-600 text-lg">*</label>
                      </div>
                    </span>
                  </span>
                </div>
                <div className="flex justify-center items-center">
                  <div className="flex w-full">
                    <span className="inline-flex items-center px-3 text-sm text-gray-00 border-2 rounded-s-md">
                      <label className="text-gray-500">http://</label>
                    </span>
                    <input
                      type="text"
                      name="embed_link"
                      className=" border-y-2 border-r-2 ps-2 input-sm w-full rounded-e-lg py-4"
                      placeholder="Enter video link"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={addVideoLinkField}
                    className="btn btn-sm ms-2"
                  >
                    <IoIosAdd size={20} />
                  </button>
                </div>
                {/* Dynamic input fields for video links */}
                {videoLinks.map((videoLink, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center mt-2"
                  >
                    <div className="flex w-full">
                      <span className="inline-flex items-center px-3 text-sm text-gray-00 border-2 rounded-s-md">
                        <label className="text-gray-500">http://</label>
                      </span>
                      <input
                        type="text"
                        className="border-y-2 border-r-2 ps-2 input-sm w-full rounded-e-lg py-4"
                        placeholder="Enter video link"
                        value={videoLink.link}
                        onChange={(e) => handleVideoLinkChange(index, e)}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeVideoLinkField(index)}
                      className="btn btn-sm ms-2 btn-outline btn-error"
                    >
                      <RiDeleteBin6Line size={20} />
                    </button>
                  </div>
                ))}

                {oldLink.length > 0 && (
                  <div>
                    {oldLink.map((link) => (
                         <div
                         key={link.id}
                         className="flex items-center justify-center mt-2"
                       >
                         <div className="flex w-full">
                           <span className="inline-flex items-center px-3 text-sm text-gray-00 border-2 rounded-s-md">
                             <label className="text-gray-500">http://</label>
                           </span>
                           <input
                             type="text"
                             name={`UpdateOldEmbedLink/${link.id}`}
                             className="border-y-2 border-r-2 ps-2 input-sm w-full rounded-e-lg py-4"
                             placeholder="Enter video link"
                             defaultValue={link.path}
                             onChange={(e) => handleOldLinkChange(link.id, e.target.value)}
                           />
                         </div>
                         <button
                            type="button"
                            onClick={() => removeOldLinkField(link.id)}
                            className="btn btn-sm ms-2 btn-outline btn-error"
                          >
                           <RiDeleteBin6Line size={20} />
                         </button>
                       </div>
                    ))}
                  </div>
                )}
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
                              <p className="text-gray-400 text-xs">
                                0.0MB
                              </p>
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

              <div className="form-control mt-2">
                <span className="label-text">
                  Unggah Dokumen
                  <span>
                    <div
                      className="tooltip tooltip-right ms-1"
                      data-tip="Judul"
                    >
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </span>
                <input
                  type="file"
                  name="dokumen"
                  className="bg-white file-input file-input-bordered w-full file-input-sm"
                />
                <div className="label mb-0">
                  <span className="label-text-alt">
                    Format dokumen PDF, Maksimal Ukuran 2 MB
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <Link
              href="/admin/menuSettings/informasi-lokasi"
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
        </form>
      </div>
    </div>
  );
}