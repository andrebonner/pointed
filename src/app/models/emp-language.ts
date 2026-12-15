import { Language } from './language';

export interface EmpLanguage {
  id: number;
  emp_number: number;
  lang_id: number;
  fluency: number;
  fluency_text?: string;
  competency: number;
  competency_text?: string;
  comments: string;
  language?: Language;
}
