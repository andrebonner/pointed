import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpSkill } from '../models/emp-skill';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpSkillService {
  baseUrl: string = environment.api_url + '/api/employees/skills';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpSkill>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpSkills(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpSkill(id: number): Observable<EmpSkill> {
    return this.http.get<EmpSkill>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createEmpSkill(_employee: EmpSkill): Observable<EmpSkill> {
    return this.http.post<EmpSkill>(this.baseUrl, _employee, this.httpOptions);
  }

  updateEmpSkill(_employee: EmpSkill, id: number): Observable<EmpSkill> {
    return this.http.put<EmpSkill>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpSkill(id: number): Observable<EmpSkill> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpSkill>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
