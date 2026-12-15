import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Membership } from '../models/membership';

@Injectable({
  providedIn: 'root',
})
export class MembershipService {
  baseUrl: string = environment.api_url + '/api/memberships';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getMemberships(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getMembership(id: number): Observable<Membership> {
    return this.http.get<Membership>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createMembership(_leave: Membership): Observable<Membership> {
    return this.http.post<Membership>(this.baseUrl, _leave, this.httpOptions);
  }

  updateMembership(_leave: Membership, id: number): Observable<Membership> {
    return this.http.put<Membership>(
      this.baseUrl + '/' + id,
      _leave,
      this.httpOptions
    );
  }
}
