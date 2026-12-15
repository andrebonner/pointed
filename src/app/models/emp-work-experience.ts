export interface EmpWorkExperience {
  id: number;
  emp_number: number;
  eexp_seqno: number;
  eexp_employer?: string;
  eexp_jobtit?: string;
  eexp_from_date?: Date;
  eexp_to_date?: Date;
  eexp_comments?: string;
  eexp_internal?: number;
}
