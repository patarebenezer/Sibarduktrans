// validationSchema.ts
import { z } from 'zod';

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png"];
const MAX_FILE_SIZE_MB = 1; 

export const ContentValidation = z.object({
  judul: z.string().min(1, "Judul tidak boleh kosong").max(30, "Judul maksimal 30 karakter"),
  deskripsi: z.string().min(1, "Deskripsi tidak boleh kosong").max(100, "Deskripsi maksimal 100 karakter"),
  alamat_url: z.string().url("Masukkan alamat URL yang valid").min(1, "Alamat URL tidak boleh kosong"),
  foto_path: z
    .any()
    .nullable()
    .refine((file) => {
      if (file.size !== 0) {
        const isValidType = ACCEPTED_IMAGE_TYPES.includes(file.type);
        const isValidSize = file.size <= MAX_FILE_SIZE_MB * 1024 * 1024;
        return isValidType && isValidSize;
      }
      return true;
    }, {
      message: "File foto tidak valid. Pastikan format dan ukuran file sesuai (maks 1MB, format .jpeg, .jpg, atau .png)."
    })
});
