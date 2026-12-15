import { User } from './user';

export interface LeaveAdjustment {
  id: number;
  emp_number: number;
  no_of_days: number;
  leave_type_id: number;
  from_date: Date;
  to_date: Date;
  credited_date: Date;
  note?: string;
  adjustment_type?: number;
  deleted?: number;
  created_by_id: number;
  created_by_name: string;
  created_by?: User;
}
