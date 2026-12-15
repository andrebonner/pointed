import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { JobCategory } from '../models/job-category';

@Injectable({
  providedIn: 'root',
})
export class JobCategoryService {
  baseUrl: string = environment.api_url + '/api/job/categories';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getJobCategories(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }
  getJobCategory(id: number): Observable<JobCategory> {
    return this.http.get<JobCategory>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
  createJobCategory(_jobCategory: JobCategory): Observable<JobCategory> {
    return this.http.post<JobCategory>(
      this.baseUrl,
      _jobCategory,
      this.httpOptions
    );
  }
  updateJobCategory(
    _jobCategory: JobCategory,
    id: number
  ): Observable<JobCategory> {
    return this.http.put<JobCategory>(
      this.baseUrl + '/' + id,
      _jobCategory,
      this.httpOptions
    );
  }
}
