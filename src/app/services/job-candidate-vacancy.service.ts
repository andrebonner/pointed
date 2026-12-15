import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { JobCandidateVacancy } from '../models/job-candidate-vacancy';

@Injectable({
  providedIn: 'root',
})
export class JobCandidateVacancyService {
  baseUrl: string = environment.api_url + '/api/job/candidate/vacancies';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getCandidateVacancies(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getCandidateVacancy(id: number): Observable<JobCandidateVacancy> {
    return this.http.get<JobCandidateVacancy>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createJobCandidateVacancy(
    candidate_vacancy: JobCandidateVacancy
  ): Observable<JobCandidateVacancy> {
    return this.http.post<JobCandidateVacancy>(
      this.baseUrl,
      candidate_vacancy,
      this.httpOptions
    );
  }

  updateCandidateVacancy(
    candidate_vacancy: JobCandidateVacancy,
    id: number
  ): Observable<JobCandidateVacancy> {
    return this.http.put<JobCandidateVacancy>(
      this.baseUrl + '/' + id,
      candidate_vacancy,
      this.httpOptions
    );
  }
}
