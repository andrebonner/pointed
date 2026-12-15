import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpEducation } from '../models/emp-education';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpEducationService {
  baseUrl: string = environment.api_url + '/api/employees/education';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpEducation>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpEducations(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpEducation(id: number): Observable<EmpEducation> {
    return this.http.get<EmpEducation>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpEducation(_employee: EmpEducation): Observable<EmpEducation> {
    return this.http.post<EmpEducation>(
      this.baseUrl,
      _employee,
      this.httpOptions
    );
  }

  updateEmpEducation(
    _employee: EmpEducation,
    id: number
  ): Observable<EmpEducation> {
    return this.http.put<EmpEducation>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpEducation(id: number): Observable<EmpEducation> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpEducation>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
