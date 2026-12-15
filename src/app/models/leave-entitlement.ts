import { User } from './user';

export interface LeaveEntitlement {
  id: number;
  emp_number: number;
  no_of_days: number;
  days_used: number;
  leave_type_id: number;
  from_date: Date;
  to_date: Date;
  credited_date: Date;
  note?: string;
  entitlement_type?: number;
  deleted: boolean;
  created_by_id: number;
  created_by_name: string;
  created_by: User;
}
