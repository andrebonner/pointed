export interface JobSpecAttachment {
  id: number;
  job_title_id: number;
  file_content: string;
  file_name: string;
  file_type?: string;
  file_size?: string;
  file_url?: string;
}
