import { getListProvinsiAll } from "@/app/(admin)/admin/master-wilayah/kabupaten/actions/list-provinsi";
import { getListKabupatenByProv } from "@/app/(admin)/admin/master-wilayah/kecamatan/actions/list-kabupaten";
import Image from "next/image";
import { useState, useEffect } from "react";
import { FaUpload } from "react-icons/fa";
import { IoIosAdd, IoMdArrowRoundForward } from "react-icons/io";
import { RiDeleteBin6Line } from "react-icons/ri";
import { TbXboxXFilled } from "react-icons/tb";
import Select from "react-select";
import { Kabupaten } from "@/types/wilayah/kabupaten";
import { Provinsi } from "@/types/wilayah/provinsi";
import Link from "next/link";
import { z } from "zod";
import { toast } from "react-toastify";
import { InfoLokasiStoreValidation } from "@/schemas/infromasi-lokasi/InfoLokasiValidation";
import { CreateInfoLokasi } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/action/create";
import "react-toastify/dist/ReactToastify.css";

interface VideoLink {
  link: string;
}

interface VideoState {
  url: string;
  name: string;
  size: number;
  file: File;
}

interface ImageLink {
  url: string;
  name: string;
  size: number;
  file: File;
}

function Form() {
  // preview for the image
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<number | null>(null);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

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

  // get provinsi and kabupaten
  const [provinsi, setProvinsi] = useState<{ value: string; label: string }[]>(
    []
  );

  const [kabupaten, setKabupaten] = useState<
    { value: string; label: string }[]
  >([]);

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

      fetchProvinsi();
  },[]);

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

  // function store
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const embedSoloInput = formData.get("embed_link") as string;
    // Jika embedSoloInput tidak null dan bukan string kosong, tambahkan ke formData
    if (embedSoloInput) {
      formData.append(`embedState`, embedSoloInput); 
    }
  

    const formValues = {
      embed_link: [
        embedSoloInput,
        ...videoLinks.map(videoLink => videoLink.link) 
      ].filter(Boolean),
      foto_profil: formData.get("foto_profil") as File ,
      video:  selectedMultipleVideos.map((video) =>  video.file),
      foto: selectedMultipleImages.map((image) => image.file),
      dokumen: formData.get("dokumen") as File,
    };

    try {
      InfoLokasiStoreValidation.parse(formValues);
      const response = await CreateInfoLokasi(formData);
      if (response?.status === 400) {
        toast.error("Failed to create Lokasi: " + response.message);
      } else {
        toast.success("Lokasi created successfully!");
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
                    <div className="tooltip tooltip-right ms-1" data-tip="Judul">
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </span>
                <Select
                  className="w-full mb-2"
                  name="provinsi_id"
                  onChange={(e) => fetchKabupaten(e?.value as string)}
                  placeholder="Pilih provinsi..."
                  options={provinsi}
                  instanceId="provinsi-select"
                  required
                />
                  <span className="label-text">
                  Kabupaten/Kota
                  <span>
                    <div className="tooltip tooltip-right ms-1" data-tip="Judul">
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </span>
                <Select
                  className="w-full mb-2 h-auto"
                  name="kabupaten_id"
                  placeholder={
                    kabupaten.length == 0
                      ? "Pilih provinsi dahulu..."
                      : "Pilih kabupaten..."
                  }
                  options={kabupaten}
                  menuPortalTarget={isClient ? document.body : null}
                  instanceId="kab-select"
                  required
                />
              </div>
            </div>
          </div>

          {/* informasi lokasi */}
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
                    <div className="tooltip tooltip-right ms-1" data-tip="Judul">
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </span>
                <input
                  name="nama_lokasi"
                  type="text"
                  placeholder="Type here"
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
              </div>

              <div className="form-control mt-2">
                <span className="label-text">
                  Deskripsi
                  <span>
                    <div className="tooltip tooltip-right ms-1" data-tip="Judul">
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </span>
                <textarea
                  name="deskripsi"
                  placeholder="Deskripsi"
                  className="textarea textarea-bordered textarea-sm w-full"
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
                            className="h-auto max-h-12 rounded-lg border object-fill"
                          />
                          <div className="flex flex-col ms-2 justify-start">
                            <p className="font-semibold text-sm">{video.name}</p>
                            <p className="text-gray-400 text-xs">
                              {formatFileSize(video.size)}
                            </p>
                          </div>
                        </div>
                        <div>
                          <button
                            type="button"
                            onClick={() => {
                              const updatedVideos = selectedMultipleVideos.filter(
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
                        name="embed_link"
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

              <div className="form-control mt-2">
                <span className="label-text">
                  Unggah Dokumen
                  <span>
                    <div className="tooltip tooltip-right ms-1" data-tip="Judul">
                      <span className="text-red-600 text-lg">*</span>
                    </div>
                  </span>
                </span>
                <input
                  type="file"
                  name="dokumen"
                  required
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

export default Form;
