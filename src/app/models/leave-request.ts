import { Leave } from './leave';
import { LeaveRequestComment } from './leave-request-comment';

export interface LeaveRequest {
  id: number;
  leave_type_id: number;
  date_applied: Date;
  emp_number: number;
  comments?: string;
  request_comments?: LeaveRequestComment[];
  leave?: Leave;
  from_date?: Date;
  to_date?: Date;
}
