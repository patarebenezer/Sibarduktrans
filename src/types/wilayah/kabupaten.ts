export const TABLE_KABUPATEN = "kabupaten";

export interface Kabupaten {
  id: number;
  nama_provinsi: string;
  provinsi_id: number;
  kabupaten: string;
  is_kabupaten_tujuan: string;
  ikon_path: string | null;
  foto_path: string | null;
  created_at: string;
  createdBy: string;
  updated_at: string;
  updatedBy: string;
}

export interface CountKabupaten {
  count: number;
}
