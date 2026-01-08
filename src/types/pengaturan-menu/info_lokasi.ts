export const TABLE_INFO_LOKASI = "info_lokasi";

export interface InfoLokasi {
  id: number;
  provinsi_id: string;
  provinsi: string;
  kabupaten_id: string;
  kabupaten: string;
  nama_lokasi: string;
  deskripsi: string | null;
  created_at: string;
  createdBy: string;
  updated_at: string;
  updatedBy: string;
  fotoCount: number;
  videoCount: number;
  fotoProfil: string;
}

export interface CountInfoLokasi {
  count: number;
}
