import { Employee } from './employee';
import { User } from './user';

export interface LeaveRequestComment {
  id: number;
  leave_request_id: number;
  created: Date;
  created_by_name: string;
  created_by_id: number;
  created_by_emp_number: number;
  comments?: string;
  created_by?: User;
  created_by_emp?: Employee;
}
