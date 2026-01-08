export const TABLE_PROVINSI = "provinsi";

export interface Provinsi {
  id: number;
  provinsi: string;
  is_provinsi_asal: string;
  is_provinsi_tujuan: string;
  ikon_path: string | null;
  foto_path: string | null;
  created_at: string;
  createdBy: string;
  updated_at: string;
  updatedBy: string;
  fotoCount: number;
  videoCount: number;
  locationCount: number;
}

export interface CountProvinsi {
  count: number;
}
