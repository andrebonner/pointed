import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpWorkExperience } from '../models/emp-work-experience';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpWorkExperienceService {
  baseUrl: string = environment.api_url + '/api/employees/work-experiences';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpWorkExperience>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpWorkExperiences(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpWorkExperience(id: number): Observable<EmpWorkExperience> {
    return this.http.get<EmpWorkExperience>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpWorkExperience(
    _employee: EmpWorkExperience
  ): Observable<EmpWorkExperience> {
    return this.http.post<EmpWorkExperience>(
      this.baseUrl,
      _employee,
      this.httpOptions
    );
  }

  updateEmpWorkExperience(
    _employee: EmpWorkExperience,
    id: number
  ): Observable<EmpWorkExperience> {
    return this.http.put<EmpWorkExperience>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpWorkExperience(id: number): Observable<EmpWorkExperience> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpWorkExperience>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
