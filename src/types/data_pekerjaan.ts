export const TABLE_DATAPEKERJAAN = "pekerjaan";

export interface DataPekerjaan {
 id: number;
 nama: string;
 created_at?: string;
 created_by?: string;
 updated_at?: string;
 updated_by?: string;
}

export interface CountDataPekerjaan {
 count: number;
}
