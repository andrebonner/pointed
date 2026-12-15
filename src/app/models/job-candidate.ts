import { JobCandidateAttachment } from './job-candidate-attachment';
import { JobCandidateHistory } from './job-candidate-history';
import { JobCandidateVacancy } from './job-candidate-vacancy';

export interface JobCandidate {
  id: number;
  first_name: string;
  middle_name?: string;
  last_name: string;
  email: string;
  contact_number?: string;
  status: number;
  status_name?: string;
  comment?: string;
  mode_of_application?: number;
  date_of_application?: Date;
  cv_file_id?: number;
  cv_text_version?: string;
  keywords?: string;
  added_person?: number;
  consent_to_keep_data?: boolean;
  candidate_vacancy?: JobCandidateVacancy;
  candidate_attachments?: JobCandidateAttachment[];
  candidate_histories?: JobCandidateHistory[];
}
