export const TABLE_JENISTRANSMIGRASI = "jenis_transmigrasi";

export interface JenisTransmigrasi {
 id: number;
 nama: string;
 created_at?: string;
 created_by?: string;
 updated_at?: string;
 updated_by?: string;
}

export interface CountJenisTransmigrasi {
 count: number;
}
