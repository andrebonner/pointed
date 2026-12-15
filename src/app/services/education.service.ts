import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Education } from '../models/education';

@Injectable({
  providedIn: 'root',
})
export class EducationService {
  baseUrl: string = environment.api_url + '/api/education';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getEducations(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getEducation(id: number): Observable<Education> {
    return this.http.get<Education>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createEducation(_leave: Education): Observable<Education> {
    return this.http.post<Education>(this.baseUrl, _leave, this.httpOptions);
  }

  updateEducation(_leave: Education, id: number): Observable<Education> {
    return this.http.put<Education>(
      this.baseUrl + '/' + id,
      _leave,
      this.httpOptions
    );
  }
}
