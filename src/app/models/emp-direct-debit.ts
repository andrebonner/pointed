export interface EmpDirectDebit {
  id: number;
  salary_id: number;
  dd_routing_num: string;
  dd_account: string;
  dd_amount: number;
  dd_account_type: string;
  dd_account_type_other?: string;
  dd_transaction_type: string;
}
