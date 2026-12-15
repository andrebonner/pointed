import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpReportTo } from '../models/emp-report-to';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpReportToService {
  baseUrl: string = environment.api_url + '/api/employees/report-tos';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpReportTo>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpReportTos(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpReportTo(id: number): Observable<EmpReportTo> {
    return this.http.get<EmpReportTo>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpReportTo(_report_to: EmpReportTo): Observable<EmpReportTo> {
    return this.http.post<EmpReportTo>(
      this.baseUrl,
      _report_to,
      this.httpOptions
    );
  }

  updateEmpReportTo(
    _report_to: EmpReportTo,
    id: number
  ): Observable<EmpReportTo> {
    return this.http.put<EmpReportTo>(
      this.baseUrl + '/' + id,
      _report_to,
      this.httpOptions
    );
  }

  deleteEmpReportTo(id: number): Observable<EmpReportTo> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpReportTo>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
