import { CurrencyType } from './currency-type';
import { EmpDirectDebit } from './emp-direct-debit';

export interface EmpBasicSalary {
  id: number;
  emp_number: number;
  sal_grd_code?: number;
  currency_id: string;
  ebsal_basic_salary?: string;
  payperiod_code?: string;
  salary_component?: string;
  comments?: string;
  direct_debit?: EmpDirectDebit;
  currency?: CurrencyType;
}
