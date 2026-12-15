import { CurrencyType } from './currency-type';

export interface PayGradeCurrency {
  link: string;
  pay_grade_id: number;
  currency_id: string;
  min_salary?: string;
  max_salary?: string;
  currency_type?: CurrencyType;
}
