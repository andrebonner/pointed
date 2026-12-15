import { TerminationReason } from './termination-reason';

export interface EmpTermination {
  id: number;
  emp_number: number;
  reason_id?: number;
  termination_date?: Date;
  note?: string;
  reason?: TerminationReason;
}
