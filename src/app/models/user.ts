import { Employee } from "./employee";
import { UserRole } from "./user-role";

export interface User {
  id: number;
  user_role_id: number;
  emp_number: number;
  email: string;
  password?: string;
  email_verified_at?: string;
  deleted?: boolean;
  status: number;
  status_name?: string;
  created_by?: number;
  modified_by?: number;
  created_at?: string;
  updated_at?: string;
  employee?: Employee;
  user_role?: UserRole;
}
