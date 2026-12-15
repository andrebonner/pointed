import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { LeaveRequest } from '../models/leave-request';

@Injectable({
  providedIn: 'root',
})
export class LeaveRequestService {
  baseUrl: string = environment.api_url + '/api/leave/requests';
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

  getLeave(id: number): Observable<LeaveRequest> {
    return this.http.get<LeaveRequest>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createLeave(_leave: LeaveRequest): Observable<LeaveRequest> {
    return this.http.post<LeaveRequest>(this.baseUrl, _leave, this.httpOptions);
  }

  updateLeave(_leave: LeaveRequest, id: number): Observable<LeaveRequest> {
    return this.http.put<LeaveRequest>(
      this.baseUrl + '/' + id,
      _leave,
      this.httpOptions
    );
  }
}
