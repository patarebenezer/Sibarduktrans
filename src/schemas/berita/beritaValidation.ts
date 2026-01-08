// validationSchema.ts
import { z } from 'zod';

const ACCEPTED_HEADER_TYPES = ["image/jpeg", "image/jpg", "image/png"];
const MAX_FOTO_SIZE_MB = 1; 

export const BeritaStoreValidation = z.object({
  judul: z.string().min(1, "Judul tidak boleh kosong").max(30, "Judul maksimal 30 karakter"),
  kontributor: z.string().min(1, "Kontributor tidak boleh kosong").max(30, "Kontributor maksimal 30 karakter"),
  deskripsi: z.string().max(100, "Deskripsi maksimal 100 karakter"),
  isDraft: z.boolean(),
  foto: z
    .array(z.any())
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
    })
});

export const BeritaUpdateValidation = z.object({
  judul: z.string().max(30, "Judul maksimal 30 karakter"),
  kontributor: z.string().max(30, "Kontributor maksimal 30 karakter"),
  deskripsi: z.string().max(100, "Deskripsi maksimal 100 karakter"),
  isDraft: z.boolean(),
  foto: z
    .array(z.any())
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
    })
});