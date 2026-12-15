import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpEmergencyContact } from '../models/emp-emergency-contact';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmergencyContactService {
  baseUrl: string = environment.api_url + '/api/employees/emergency-contacts';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpEmergencyContact>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpEmergencyContacts(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpEmergencyContact(id: number): Observable<EmpEmergencyContact> {
    return this.http.get<EmpEmergencyContact>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpEmergencyContact(
    _employee: EmpEmergencyContact
  ): Observable<EmpEmergencyContact> {
    return this.http.post<EmpEmergencyContact>(
      this.baseUrl,
      _employee,
      this.httpOptions
    );
  }

  updateEmpEmergencyContact(
    _employee: EmpEmergencyContact,
    id: number
  ): Observable<EmpEmergencyContact> {
    return this.http.put<EmpEmergencyContact>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpEmergencyContact(id: number): Observable<EmpEmergencyContact> {
    let token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpEmergencyContact>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
