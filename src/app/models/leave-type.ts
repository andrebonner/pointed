export interface LeaveType {
  id: number;
  name: string;
  deleted?: boolean;
  exclude_in_reports_if_no_entitlement: boolean;
  operational_country_id: number;
}
