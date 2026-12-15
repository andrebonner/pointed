export interface JobCandidateHistory {
  id: number;
  candidate_id: number;
  vacancy_id?: number;
  candidate_vacancy_name?: string;
  interview_id?: number;
  action: number;
  performed_by?: number;
  performed_date: Date;
  note?: string;
  interviewers?: string;
  description?: string;
}
