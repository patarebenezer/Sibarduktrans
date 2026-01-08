export const TABLE_KONTEN = "konten";

export interface Konten {
  id: number;
  judul: string;
  deskripsi: string;
  alamat_url: string;
  foto_path: string;
  created_at: string;
  created_by: number;
  updated_at: string;
  updated_by: number;
}
