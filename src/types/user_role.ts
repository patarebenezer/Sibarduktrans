export const TABLE_USER_ROLE = "user_role";

export interface UserRole {
  id: number;
  user_id: number;
  role_id: number;
  name: string;
}
