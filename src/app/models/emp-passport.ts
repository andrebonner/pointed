import { Country } from './country';

export interface EmpPassport {
  id: number;
  emp_number: number;
  ep_seqno: number;
  ep_passport_num: string;
  ep_passport_issued_date?: Date;
  ep_passport_expire_date?: Date;
  ep_comments?: string;
  ep_passport_type_flg?: number;
  ep_passport_type?: string;
  ep_i9_status?: string;
  ep_i9_review_date?: Date;
  cou_code?: string;
  country?: Country;
}
