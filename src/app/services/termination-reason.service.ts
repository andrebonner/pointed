import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { TerminationReason } from '../models/termination-reason';

@Injectable({
  providedIn: 'root',
})
export class TerminationReasonService {
  baseUrl: string = environment.api_url + '/api/employees/termination/reasons';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getTerminationReasons(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getTerminationReason(id: number): Observable<TerminationReason> {
    return this.http.get<TerminationReason>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createTerminationReason(
    _leave: TerminationReason
  ): Observable<TerminationReason> {
    return this.http.post<TerminationReason>(
      this.baseUrl,
      _leave,
      this.httpOptions
    );
  }

  updateTerminationReason(
    _leave: TerminationReason,
    id: number
  ): Observable<TerminationReason> {
    return this.http.put<TerminationReason>(
      this.baseUrl + '/' + id,
      _leave,
      this.httpOptions
    );
  }
}
