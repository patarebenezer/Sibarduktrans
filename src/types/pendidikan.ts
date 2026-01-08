export const TABLE_PENDIDIKAN = "pendidikan";

export interface Pendidikan {
 id: number;
 nama: string;
 created_at?: string;
 created_by?: string;
 updated_at?: string;
 updated_by?: string;
}

export interface CountPendidikan {
 count: number;
}
