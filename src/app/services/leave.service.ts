import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Leave } from '../models/leave';

@Injectable({
  providedIn: 'root',
})
export class LeaveService {
  baseUrl: string = environment.api_url + '/api/leave';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getLeaves(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getLeave(id: number): Observable<Leave> {
    return this.http.get<Leave>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createLeave(_leave: Leave): Observable<Leave> {
    return this.http.post<Leave>(this.baseUrl, _leave, this.httpOptions);
  }

  updateLeave(_leave: Leave, id: number): Observable<Leave> {
    return this.http.put<Leave>(
      this.baseUrl + '/' + id,
      _leave,
      this.httpOptions
    );
  }
}
