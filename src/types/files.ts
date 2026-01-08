export const TABLE_FILES= "files";

export interface Files {
  id: number;
  table_name: string;
  table_id: number;
  column_name: string | null;
  type: string;
  path: string;
  created_at: string;
  createdBy: string;
  updated_at: string;
  updatedBy: string;
}