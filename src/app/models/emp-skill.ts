import { Skill } from './skill';

export interface EmpSkill {
  id: number;
  emp_number: number;
  skill_id: number;
  years_of_exp: number;
  comments: string;
  skill?: Skill;
}
