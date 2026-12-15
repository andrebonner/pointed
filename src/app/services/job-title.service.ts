import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { JobTitle } from '../models/job-title';

@Injectable({
  providedIn: 'root',
})
export class JobTitleService {
  baseUrl: string = environment.api_url + '/api/job/titles';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getJobTitles(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getJobTitle(id: number): Observable<JobTitle> {
    return this.http.get<JobTitle>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createJobTitle(_location: JobTitle): Observable<JobTitle> {
    return this.http.post<JobTitle>(this.baseUrl, _location, this.httpOptions);
  }

  updateJobTitle(_location: JobTitle, id: number): Observable<JobTitle> {
    return this.http.put<JobTitle>(
      this.baseUrl + '/' + id,
      _location,
      this.httpOptions
    );
  }
}
