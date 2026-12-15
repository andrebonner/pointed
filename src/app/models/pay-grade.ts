import { PayGradeCurrency } from './pay-grade-currency';

export interface PayGrade {
  id: number;
  name: string;
  currencies?: PayGradeCurrency[];
}
