import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { JobVacancy } from '../models/job-vacancy';

@Injectable({
  providedIn: 'root',
})
export class JobVacancyService {
  baseUrl: string = environment.api_url + '/api/job/vacancies';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getVacancies(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getVacancy(id: number): Observable<JobVacancy> {
    return this.http.get<JobVacancy>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createJobVacancy(_vacancy: JobVacancy): Observable<JobVacancy> {
    return this.http.post<JobVacancy>(this.baseUrl, _vacancy, this.httpOptions);
  }

  updateVacancy(_vacancy: JobVacancy, id: number): Observable<JobVacancy> {
    return this.http.put<JobVacancy>(
      this.baseUrl + '/' + id,
      _vacancy,
      this.httpOptions
    );
  }
}
