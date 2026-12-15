import { Membership } from "./membership";

export interface EmpMemberDetail {
  id: number;
  emp_number: number;
  membership_code: number;
  ememb_subscript_ownership?: string;
  ememb_subscript_amount?: string;
  ememb_subs_currency?: string;
  ememb_commence_date?: Date;
  ememb_renewal_date?: Date;
  membership?: Membership;
}
