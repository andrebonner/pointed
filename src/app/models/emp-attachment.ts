export interface EmpAttachment {
  emp_number: number;
  eattach_id: number;
  eattach_desc?: string;
  eattach_filename: string;
  eattach_size?: string;
  eattach_attachment: string;
  eattach_type?: string;
  screen?: string;
  attached_by: number;
  attached_by_name: string;
  attached_time: number;
  file_url?: string;
}
