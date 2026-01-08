import { UserPermission } from "@/types/user_permission";
import { UserRole } from "@/types/user_role";

export const TABLE_USERS = "users";

export interface User {
  id: number;
  nama: string;
  no_telepon: string | null;
  email: string;
  password: string;
  provinsi_id: number | null;
  kabupaten_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface AuthUser {
  id: number;
  nama: string;
  no_telepon: string | null;
  email: string;
  provinsi_id: number | null;
  kabupaten_id: number | null;
  roles: UserRole[];
  permissions: UserPermission[];
}

export interface CountUser {
  count: number;
}
