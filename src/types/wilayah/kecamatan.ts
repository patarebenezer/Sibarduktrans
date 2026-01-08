export const TABLE_KECAMATAN = "kecamatan";

export interface Kecamatan {
  id: number;
  nama_kabupaten: string;
  provinsi_id: number;
  kabupaten_id: number;
  kecamatan: string;
  created_at: string;
  createdBy: string;
  updated_at: string;
  updatedBy: string;
}

export interface CountKecamatan {
  count: number;
}
