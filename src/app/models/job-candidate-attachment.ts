export interface JobCandidateAttachment {
  id: number;
  candidate_id: number;
  file_name: string;
  file_type?: string;
  file_size?: string;
  file_content: string;
  attachment_type?: number;
}
