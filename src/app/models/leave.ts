import { LeaveEntitlement } from './leave-entitlement';
import { LeaveType } from './leave-type';

export interface Leave {
  id: number;
  date: Date;
  length_hours: number;
  length_days: number;
  status: number;
  comments?: string;
  leave_request_id: number;
  leave_type_id: number;
  emp_number: number;
  start_time: Date;
  end_time: Date;
  duration_type?: number;
  leave_entitlement?: LeaveEntitlement;
  leave_type?: LeaveType;
}
