export const TABLE_BERITA = "berita";

export interface Berita {
  id: number;
  judul: string;
  kontributor: string;
  kabupaten: string;
  deskripsi: string | null;
  artikel: string | null;
  is_publish: boolean ;
  created_at: string;
  createdBy: string;
  updated_at: string;
  updatedBy: string;
}

export interface CountBerita {
  count: number;
}
