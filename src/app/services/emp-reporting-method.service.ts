import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpReportingMethod } from '../models/emp-reporting-method';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpReportingMethodService {
  baseUrl: string = environment.api_url + '/api/reporting-methods';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpReportingMethod>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpReportingMethods(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpReportingMethod(id: number): Observable<EmpReportingMethod> {
    return this.http.get<EmpReportingMethod>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpReportingMethod(
    _employee: EmpReportingMethod
  ): Observable<EmpReportingMethod> {
    return this.http.post<EmpReportingMethod>(
      this.baseUrl,
      _employee,
      this.httpOptions
    );
  }

  updateEmpReportingMethod(
    _employee: EmpReportingMethod,
    id: number
  ): Observable<EmpReportingMethod> {
    return this.http.put<EmpReportingMethod>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpReportingMethod(id: number): Observable<EmpReportingMethod> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpReportingMethod>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
