export const TABLE_JENIS_DOKUMEN = "jenis_dokumen";

export interface JenisDokumen {
  id: number;
  jenis: string;
  is_active: boolean;
  created_at: string;
  createdBy: string;
  updated_at: string;
  updatedBy: string;
}

export interface CountJenisDokumen {
  count: number;
}
