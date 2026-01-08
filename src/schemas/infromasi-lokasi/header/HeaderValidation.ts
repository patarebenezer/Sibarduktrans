// validationSchema.ts
import { z } from 'zod';

const ACCEPTED_ICON_TYPES = ["image/svg", "image/png"];
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png"];
const MAX_FILE_SIZE_MB = 1; 
const MAX_ICON_SIZE_KB = 500;

export const HeaderValidation = z.object({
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
    }),
  ikon_path: z
    .any()
    .nullable()
    .refine((file) => {
      if (file.size !== 0) {
        const isValidType = ACCEPTED_ICON_TYPES.includes(file.type);
        const isValidSize = file.size <= MAX_ICON_SIZE_KB * 1024;
        return isValidType && isValidSize;
      }
      return true;
    }, {
      message: "File ikon tidak valid. Pastikan format dan ukuran file sesuai (maks 500KB, format .png atau .svg)."
    })
});
