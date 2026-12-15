export interface EmpDependent {
  id: number;
  emp_number: number;
  ed_seqno: number;
  ed_name: string;
  ed_relationship_type?: string;
  ed_relationship: string;
  ed_date_of_birth?: Date;
}
