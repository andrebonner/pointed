import { License } from './license';

export interface EmpLicense {
  id: number;
  emp_number: number;
  license_id: number;
  license_no: string;
  license_issued_date: Date;
  license_expiry_date: Date;
  license?: License;
}
