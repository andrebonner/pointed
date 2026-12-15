import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpDependent } from '../models/emp-dependent';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpDependentService {
  baseUrl: string = environment.api_url + '/api/employees/dependents';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpDependent>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpDependents(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpDependent(id: number): Observable<EmpDependent> {
    return this.http.get<EmpDependent>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpDependent(_employee: EmpDependent): Observable<EmpDependent> {
    return this.http.post<EmpDependent>(
      this.baseUrl,
      _employee,
      this.httpOptions
    );
  }

  updateEmpDependent(
    _employee: EmpDependent,
    id: number
  ): Observable<EmpDependent> {
    return this.http.put<EmpDependent>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpDependent(id: number): Observable<EmpDependent> {
    let token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpDependent>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
