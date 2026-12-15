import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmploymentStatus } from '../models/employment-status';

@Injectable({
  providedIn: 'root',
})
export class EmployeeStatusService {
  baseUrl: string = environment.api_url + '/api/employment-status';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getEmploymentStatuses(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }
  getEmploymentStatus(id: number): Observable<EmploymentStatus> {
    return this.http.get<EmploymentStatus>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
  createEmploymentStatus(
    _employmentStatus: EmploymentStatus
  ): Observable<EmploymentStatus> {
    return this.http.post<EmploymentStatus>(
      this.baseUrl,
      _employmentStatus,
      this.httpOptions
    );
  }
  updateEmploymentStatus(
    _employmentStatus: EmploymentStatus,
    id: number
  ): Observable<EmploymentStatus> {
    return this.http.put<EmploymentStatus>(
      this.baseUrl + '/' + id,
      _employmentStatus,
      this.httpOptions
    );
  }
}
