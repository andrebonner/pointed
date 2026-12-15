import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpTermination } from '../models/emp-termination';

@Injectable({
  providedIn: 'root',
})
export class EmpTerminationService {
  baseUrl: string = environment.api_url + '/api/employees/terminations';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getEmpTerminations(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getEmpTermination(id: number): Observable<EmpTermination> {
    return this.http.get<EmpTermination>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpTermination(
    _termination: EmpTermination
  ): Observable<EmpTermination> {
    return this.http.post<EmpTermination>(
      this.baseUrl,
      _termination,
      this.httpOptions
    );
  }

  updateEmpTermination(
    _termination: EmpTermination,
    id: number
  ): Observable<EmpTermination> {
    return this.http.put<EmpTermination>(
      this.baseUrl + '/' + id,
      _termination,
      this.httpOptions
    );
  }
}
