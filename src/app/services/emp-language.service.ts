import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpLanguage } from '../models/emp-language';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpLanguageService {
  baseUrl: string = environment.api_url + '/api/employees/languages';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpLanguage>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpLanguages(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpLanguage(id: number): Observable<EmpLanguage> {
    return this.http.get<EmpLanguage>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpLanguage(_employee: EmpLanguage): Observable<EmpLanguage> {
    return this.http.post<EmpLanguage>(
      this.baseUrl,
      _employee,
      this.httpOptions
    );
  }

  updateEmpLanguage(
    _employee: EmpLanguage,
    id: number
  ): Observable<EmpLanguage> {
    return this.http.put<EmpLanguage>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpLanguage(id: number): Observable<EmpLanguage> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpLanguage>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
