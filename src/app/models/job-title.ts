import { JobSpecAttachment } from './job-spec-attachment';

export interface JobTitle {
  id: number;
  job_title: string;
  job_description: string;
  note?: string;
  is_deleted?: boolean;
  job_specification_attachment?: JobSpecAttachment;
}
