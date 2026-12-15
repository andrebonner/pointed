import { Employee } from "./employee";

export interface Location {
  id : number;
  name: string;
  country_code?: string;
  country?: string;
  province?: string;
  city?: string;
  address?: string;
  zip_code?: string;
  phone?: string;
  email?: string;
  fax?: string;
  employee?: Employee[];
  notes?: string;
}
