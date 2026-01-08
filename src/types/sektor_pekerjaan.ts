export const TABLE_SEKTORPEKERJAAN = "sektor";

export interface SektorPekerjaan {
 id: number;
 nama: string;
 created_at?: string;
 created_by?: string;
 updated_at?: string;
 updated_by?: string;
}

export interface CountSektorPekerjaan {
 count: number;
}
