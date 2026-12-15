import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { JobCandidate } from '../models/job-candidate';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class JobCandidateService {
  baseUrl: string = environment.api_url + '/api/job/candidates';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient, private authService: AuthService) {}

  getCandidates(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getCandidate(id: number): Observable<JobCandidate> {
    return this.http.get<JobCandidate>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createJobCandidate(_candidate: JobCandidate): Observable<JobCandidate> {
    let token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.post<JobCandidate>(
      this.baseUrl,
      _candidate,
      this.httpOptions
    );
  }

  updateCandidate(
    _candidate: JobCandidate,
    id: number
  ): Observable<JobCandidate> {
    let token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.put<JobCandidate>(
      this.baseUrl + '/' + id,
      _candidate,
      this.httpOptions
    );
  }

  searchCandidates(_search: any): Observable<any> {
    return this.http.post<JobCandidate[]>(
      this.baseUrl + '/search',
      _search,
      this.httpOptions
    );
  }
}
