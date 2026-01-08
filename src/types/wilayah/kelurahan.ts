export const TABLE_KELURAHAN = "kelurahan";

export interface Kelurahan {
  id: number;
  nama_kecamatan: string;
  provinsi_id: number;
  kabupaten_id: number;
  kecamatan_id: number;
  kelurahan: string;
  created_at: string;
  createdBy: string;
  updated_at: string;
  updatedBy: string;
}

export interface CountKelurahan {
  count: number;
}
