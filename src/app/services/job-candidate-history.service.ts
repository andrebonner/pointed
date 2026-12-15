import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { JobCandidateHistory } from '../models/job-candidate-history';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class JobCandidateHistoryService {
  baseUrl: string = environment.api_url + '/api/job/candidate/histories';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient, private authService: AuthService) {}

  getCandidateHistories(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getCandidateHistory(id: number): Observable<JobCandidateHistory> {
    return this.http.get<JobCandidateHistory>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createCandidateHistory(
    _candidate: JobCandidateHistory
  ): Observable<JobCandidateHistory> {
    let token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.post<JobCandidateHistory>(
      this.baseUrl,
      _candidate,
      this.httpOptions
    );
  }

  updateCandidateHistory(
    _candidate: JobCandidateHistory,
    id: number
  ): Observable<JobCandidateHistory> {
    return this.http.put<JobCandidateHistory>(
      this.baseUrl + '/' + id,
      _candidate,
      this.httpOptions
    );
  }
}
