import { JobVacancy } from './job-vacancy';

export interface JobCandidateVacancy {
  id: number;
  vacancy_id: number;
  candidate_id: number;
  applied_date?: Date;
  status?: string;
  vacancy?: JobVacancy;
}
