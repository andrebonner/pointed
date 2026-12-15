import { Education } from './education';

export interface EmpEducation {
  id: number;
  emp_number: number;
  education_id: number;
  institute?: string;
  major?: string;
  year?: number;
  score?: string;
  start_date?: Date;
  end_date?: Date;
  education?: Education;
}
