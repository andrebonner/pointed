import { EmpReportingMethod } from './emp-reporting-method';

export interface EmpReportTo {
  id: number;
  erep_sup_emp_number: number;
  erep_sup_emp_name?: string;
  erep_sub_emp_number: number;
  erep_sub_emp_name?: string;
  erep_reporting_mode: number;
  erep_reporting_other?: string;
  reporting_mode?: EmpReportingMethod;
}
