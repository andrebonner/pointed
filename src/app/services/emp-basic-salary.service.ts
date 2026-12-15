import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpBasicSalary } from '../models/emp-basic-salary';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpBasicSalaryService {
  baseUrl: string = environment.api_url + '/api/employees/basic-salaries';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpBasicSalary>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpBasicSalaries(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpBasicSalary(id: number): Observable<EmpBasicSalary> {
    return this.http.get<EmpBasicSalary>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpBasicSalary(_employee: EmpBasicSalary): Observable<EmpBasicSalary> {
    return this.http.post<EmpBasicSalary>(
      this.baseUrl,
      _employee,
      this.httpOptions
    );
  }

  updateEmpBasicSalary(
    _employee: EmpBasicSalary,
    id: number
  ): Observable<EmpBasicSalary> {
    return this.http.put<EmpBasicSalary>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpBasicSalary(id: number): Observable<EmpBasicSalary> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpBasicSalary>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
