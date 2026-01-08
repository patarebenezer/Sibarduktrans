// validationSchema.ts
import { z } from 'zod';

const ACCEPTED_HEADER_TYPES = ["image/jpeg", "image/jpg", "image/png"];
const ACCEPTED_VIDEO_TYPES = ["video/mp4"];
const ACCEPTED_DOCUMENT_TYPES = ["application/pdf"];
const MAX_FILE_SIZE_MB = 2; 
const MAX_VIDEO_SIZE_MB = 25; 
const MAX_FOTO_SIZE_MB = 1; 
const addvideoLinkSchema = z.string().url("Masukkan alamat URL yang valid").min(1, "Alamat URL tidak boleh kosong");
const editvideoLinkSchema = z.string().url("Masukkan alamat URL yang valid");
const oldVideoLinkSchema = z.string().url("Masukkan alamat URL yang valid");

export const InfoLokasiValidation = z.object({
  embed_link: z.array(editvideoLinkSchema),
  old_embed_link: z.array(oldVideoLinkSchema),
  foto_profil: z
    .any()
    .nullable()
    .refine((file) => {
      if (file.size !== 0) {
        const isValidType = ACCEPTED_HEADER_TYPES.includes(file.type);
        const isValidSize = file.size <= MAX_FOTO_SIZE_MB * 1024 * 1024;
        return isValidType && isValidSize;
      }
      return true;
    }, {
      message: "File foto profil tidak valid. Pastikan format dan ukuran file sesuai (maks 1MB, format .jpeg, .jpg, atau .png)."
    }),
  video: z
    .array(z.any().nullable())
    .refine(files => {
      return files.every(file => {
        if (file && file.size !== 0) {
          const isValidType = ACCEPTED_VIDEO_TYPES.includes(file.type);
          const isValidSize = file.size <= MAX_VIDEO_SIZE_MB * 1024 * 1024;
          return isValidType && isValidSize;
        }
        return true;
      });
    },{
      message: "File video tidak valid. Pastikan format dan ukuran file sesuai (maks 25MB, format .mp4)."
    }),
  foto: z
    .array(z.any().nullable())
    .refine(files => {
      return files.every(file => {
        if (file && file.size !== 0) {
          const isValidType = ACCEPTED_HEADER_TYPES.includes(file.type);
          const isValidSize = file.size <= MAX_FOTO_SIZE_MB * 1024 * 1024;
          return isValidType && isValidSize;
        }
        return true;
      });
    }, {
      message: "File foto tidak valid. Pastikan format dan ukuran file sesuai (maks 1MB, format .jpeg, .jpg, atau .png)."
    }),
  dokumen: z
    .any()
    .nullable()
    .refine((file) => {
      if (file.size !== 0) {
        const isValidType = ACCEPTED_DOCUMENT_TYPES.includes(file.type);
        const isValidSize = file.size <= MAX_FILE_SIZE_MB * 1024 * 1024;
        return isValidType && isValidSize;
      }
      return true;
    }, {
      message: "File dokumen tidak valid. Pastikan format dan ukuran file sesuai (maks 2MB, format .pdf)."
    }),
});


export const InfoLokasiStoreValidation = z.object({
  embed_link: z.array(addvideoLinkSchema),
  foto_profil: z
    .any()
    .refine((file) => file.size !== 0, {
      message: "File foto profil harus diunggah." // Pesan untuk field wajib
    })
    .refine((file) => {
      if (file.size !== 0) {
        const isValidType = ACCEPTED_HEADER_TYPES.includes(file.type);
        const isValidSize = file.size <= MAX_FOTO_SIZE_MB * 1024 * 1024;
        return isValidType && isValidSize;
      }
      return true;
    }, {
      message: "File foto profil tidak valid. Pastikan format dan ukuran file sesuai (maks 1MB, format .jpeg, .jpg, atau .png)."
    }),
  video: z
    .array(z.any())
    .min(1, {
      message: "Setidaknya satu file video harus diunggah."
    })
    .refine(files => {
      return files.every(file => {
        if (file && file.size !== 0) {
          const isValidType = ACCEPTED_VIDEO_TYPES.includes(file.type);
          const isValidSize = file.size <= MAX_VIDEO_SIZE_MB * 1024 * 1024;
          return isValidType && isValidSize;
        }
        return false; 
      });
    },{
      message: "File video tidak valid. Pastikan format dan ukuran file sesuai (maks 25MB, format .mp4)."
    }),
  foto: z
    .array(z.any())
    .min(1, {
      message: "Setidaknya satu file foto harus diunggah."
    })
    .refine(files => {
      return files.every(file => {
        if (file && file.size !== 0) {
          const isValidType = ACCEPTED_HEADER_TYPES.includes(file.type);
          const isValidSize = file.size <= MAX_FOTO_SIZE_MB * 1024 * 1024;
          return isValidType && isValidSize;
        }
        return false; 
      });
    }, {
      message: "File foto tidak valid. Pastikan format dan ukuran file sesuai (maks 1MB, format .jpeg, .jpg, atau .png)."
    }),
  dokumen: z
    .any()
    .refine((file) => {
      if (file.size !== 0) {
        const isValidType = ACCEPTED_DOCUMENT_TYPES.includes(file.type);
        const isValidSize = file.size <= MAX_FILE_SIZE_MB * 1024 * 1024;
        return isValidType && isValidSize;
      }
      return false;
    }, {
      message: "File dokumen tidak valid. Pastikan format dan ukuran file sesuai (maks 2MB, format .pdf)."
    }),
});
