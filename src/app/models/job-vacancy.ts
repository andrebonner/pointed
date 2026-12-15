import { Employee } from './employee';

export interface JobVacancy {
  id: number;
  job_title_code: number;
  hiring_manager_id: number;
  name: string;
  description: string;
  no_of_positions: number;
  status: number;
  status_name?: string;
  published_in_feed: boolean;
  defined_time: Date;
  updated_time: Date;
  hiring_manager?: Employee;
}
