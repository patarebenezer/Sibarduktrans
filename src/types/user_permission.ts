export const TABLE_USER_PERMISSION = "user_permission";

export interface UserPermission {
  id: number;
  user_id: number;
  permission_id: number;
  code: string;
  name: string;
}
