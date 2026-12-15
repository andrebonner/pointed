import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpMemberDetail } from '../models/emp-member-detail';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpMemberDetailService {
  baseUrl: string = environment.api_url + '/api/employees/member-details';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpMemberDetail>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpMemberDetails(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpMemberDetail(id: number): Observable<EmpMemberDetail> {
    return this.http.get<EmpMemberDetail>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpMemberDetail(
    _employee: EmpMemberDetail
  ): Observable<EmpMemberDetail> {
    return this.http.post<EmpMemberDetail>(
      this.baseUrl,
      _employee,
      this.httpOptions
    );
  }

  updateEmpMemberDetail(
    _employee: EmpMemberDetail,
    id: number
  ): Observable<EmpMemberDetail> {
    return this.http.put<EmpMemberDetail>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpMemberDetail(id: number): Observable<EmpMemberDetail> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpMemberDetail>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
