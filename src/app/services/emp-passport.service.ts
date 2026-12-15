import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpPassport } from '../models/emp-passport';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpPassportService {
  baseUrl: string = environment.api_url + '/api/employees/passports';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpPassport>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpPassports(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpPassport(id: number): Observable<EmpPassport> {
    return this.http.get<EmpPassport>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpPassport(_employee: EmpPassport): Observable<EmpPassport> {
    return this.http.post<EmpPassport>(
      this.baseUrl,
      _employee,
      this.httpOptions
    );
  }

  updateEmpPassport(
    _employee: EmpPassport,
    id: number
  ): Observable<EmpPassport> {
    return this.http.put<EmpPassport>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpPassport(id: number): Observable<EmpPassport> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpPassport>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
