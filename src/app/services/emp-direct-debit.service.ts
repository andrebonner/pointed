import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpDirectDebit } from '../models/emp-direct-debit';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpDirectDebitService {
  baseUrl: string = environment.api_url + '/api/employees/direct-debits';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpDirectDebit>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpDirectDebits(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpDirectDebit(id: number): Observable<EmpDirectDebit> {
    return this.http.get<EmpDirectDebit>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpDirectDebit(_employee: EmpDirectDebit): Observable<EmpDirectDebit> {
    return this.http.post<EmpDirectDebit>(
      this.baseUrl,
      _employee,
      this.httpOptions
    );
  }

  updateEmpDirectDebit(
    _employee: EmpDirectDebit,
    id: number
  ): Observable<EmpDirectDebit> {
    return this.http.put<EmpDirectDebit>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpDirectDebit(id: number): Observable<EmpDirectDebit> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpDirectDebit>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
