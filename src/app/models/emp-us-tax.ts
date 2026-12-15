export interface EmpUsTax {
  id: number;
  emp_number: number;
  tax_federal_status?: string;
  tax_federal_exceptions?: number;
  tax_state?: string;
  tax_state_status?: string;
  tax_state_exceptions?: number;
  tax_unemp_state?: string;
  tax_work_state?: string;
}
